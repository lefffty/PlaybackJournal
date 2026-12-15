import { beforeEach, describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";

import CommentForm from "./CommentForm";
import ReviewService from "../../../services/ReviewService";

jest.mock("../../../services/ReviewService", () => ({
    __esModule: true,
    default: {
        createComment: jest.fn(),
    },
}));

describe("CommentForm component", () => {
    const mockOnCommentAdded = jest.fn();

    const renderComponent = ({ reviewId = "1", ...props } = {}) =>
        render(
            <CommentForm
                reviewId={reviewId}
                onCommentAdded={mockOnCommentAdded}
                {...props}
            />
        );

    beforeEach(() => {
        jest.clearAllMocks();
        ReviewService.createComment.mockResolvedValue({ data: {} });
    });

    describe("initial render", () => {
        it("should render form card", () => {
            renderComponent();
            expect(screen.getByTestId("comment-form-card")).toBeInTheDocument();
        });

        it("should render textarea and submit button", () => {
            renderComponent();
            expect(screen.getByTestId("comment-form-textarea")).toBeInTheDocument();
            expect(screen.getByTestId("comment-form-submit")).toBeInTheDocument();
        });

        it("should render submit button with label 'Отправить'", () => {
            renderComponent();
            expect(screen.getByTestId("comment-form-submit")).toHaveTextContent(
                "Отправить"
            );
        });

        it("should start with empty textarea", () => {
            renderComponent();
            expect(screen.getByTestId("comment-form-textarea")).toHaveValue("");
        });

        it("should not show validation feedback before submit", () => {
            renderComponent();
            expect(screen.getByTestId("comment-form-textarea")).not.toHaveClass(
                "is-invalid"
            );
        });

        it("should not show API error on mount", () => {
            renderComponent();
            expect(
                screen.queryByTestId("comment-form-api-error")
            ).not.toBeInTheDocument();
        });
    });

    describe("validation", () => {
        it("should show validation error when submitting empty text", () => {
            renderComponent();
            fireEvent.click(screen.getByTestId("comment-form-submit"));
            expect(screen.getByTestId("comment-form-textarea")).toHaveClass("is-invalid");
            expect(ReviewService.createComment).not.toHaveBeenCalled();
        });

        it("should show validation error when submitting whitespace-only text", () => {
            renderComponent();
            fireEvent.change(screen.getByTestId("comment-form-textarea"), {
                target: { value: "   " },
            });
            fireEvent.click(screen.getByTestId("comment-form-submit"));
            expect(screen.getByTestId("comment-form-textarea")).toHaveClass("is-invalid");
            expect(ReviewService.createComment).not.toHaveBeenCalled();
        });

        it("should clear validation error when user types", () => {
            renderComponent();
            fireEvent.click(screen.getByTestId("comment-form-submit"));
            expect(screen.getByTestId("comment-form-textarea")).toHaveClass("is-invalid");

            fireEvent.change(screen.getByTestId("comment-form-textarea"), {
                target: { value: "New text" },
            });
            expect(screen.getByTestId("comment-form-textarea")).not.toHaveClass(
                "is-invalid"
            );
        });

        it("should not mark textarea invalid initially", () => {
            renderComponent();
            expect(screen.getByTestId("comment-form-textarea")).not.toHaveClass(
                "is-invalid"
            );
        });

        it("should mark textarea invalid after failed validation", () => {
            renderComponent();
            fireEvent.click(screen.getByTestId("comment-form-submit"));
            expect(screen.getByTestId("comment-form-textarea")).toHaveClass(
                "is-invalid"
            );
        });
    });

    describe("successful submission", () => {
        it("should call createComment with correct payload", async () => {
            renderComponent({ reviewId: "42" });
            fireEvent.change(screen.getByTestId("comment-form-textarea"), {
                target: { value: "Great review!" },
            });
            fireEvent.click(screen.getByTestId("comment-form-submit"));

            await waitFor(() => {
                expect(ReviewService.createComment).toHaveBeenCalledWith({
                    review: "42",
                    text: "Great review!",
                });
            });
        });

        it("should clear textarea after successful submit", async () => {
            renderComponent();
            fireEvent.change(screen.getByTestId("comment-form-textarea"), {
                target: { value: "Great review!" },
            });
            fireEvent.click(screen.getByTestId("comment-form-submit"));

            await waitFor(() => {
                expect(screen.getByTestId("comment-form-textarea")).toHaveValue("");
            });
        });

        it("should call onCommentAdded after successful submit", async () => {
            renderComponent();
            fireEvent.change(screen.getByTestId("comment-form-textarea"), {
                target: { value: "Great review!" },
            });
            fireEvent.click(screen.getByTestId("comment-form-submit"));

            await waitFor(() => {
                expect(mockOnCommentAdded).toHaveBeenCalledTimes(1);
            });
        });

        it("should not crash if onCommentAdded is not provided", async () => {
            renderComponent({ onCommentAdded: undefined });
            fireEvent.change(screen.getByTestId("comment-form-textarea"), {
                target: { value: "Great review!" },
            });
            fireEvent.click(screen.getByTestId("comment-form-submit"));

            await waitFor(() => {
                expect(ReviewService.createComment).toHaveBeenCalledTimes(1);
            });
        });

        it("should clear validation error after successful submit", async () => {
            renderComponent();
            fireEvent.click(screen.getByTestId("comment-form-submit"));
            expect(screen.getByTestId("comment-form-textarea")).toHaveClass("is-invalid");

            fireEvent.change(screen.getByTestId("comment-form-textarea"), {
                target: { value: "Fixed text" },
            });
            fireEvent.click(screen.getByTestId("comment-form-submit"));

            await waitFor(() => {
                expect(ReviewService.createComment).toHaveBeenCalledTimes(1);
            });
            expect(screen.getByTestId("comment-form-textarea")).not.toHaveClass(
                "is-invalid"
            );
        });
    });

    describe("API error handling", () => {
        it("should show API error alert when createComment fails", async () => {
            ReviewService.createComment.mockRejectedValueOnce(
                new Error("Network error")
            );
            renderComponent();
            fireEvent.change(screen.getByTestId("comment-form-textarea"), {
                target: { value: "Great review!" },
            });
            fireEvent.click(screen.getByTestId("comment-form-submit"));

            const alert = await screen.findByTestId("comment-form-api-error");
            expect(alert).toBeInTheDocument();
            expect(alert).toHaveTextContent(/Network error/);
        });

        it("should NOT show validation error when API fails", async () => {
            ReviewService.createComment.mockRejectedValueOnce(
                new Error("Network error")
            );
            renderComponent();
            fireEvent.change(screen.getByTestId("comment-form-textarea"), {
                target: { value: "Great review!" },
            });
            fireEvent.click(screen.getByTestId("comment-form-submit"));

            await screen.findByTestId("comment-form-api-error");
            expect(screen.getByTestId("comment-form-textarea")).not.toHaveClass(
                "is-invalid"
            );
        });

        it("should keep text in textarea when API fails", async () => {
            ReviewService.createComment.mockRejectedValueOnce(
                new Error("Network error")
            );
            renderComponent();
            fireEvent.change(screen.getByTestId("comment-form-textarea"), {
                target: { value: "Great review!" },
            });
            fireEvent.click(screen.getByTestId("comment-form-submit"));

            await screen.findByTestId("comment-form-api-error");
            expect(screen.getByTestId("comment-form-textarea")).toHaveValue(
                "Great review!"
            );
        });

        it("should not call onCommentAdded when API fails", async () => {
            ReviewService.createComment.mockRejectedValueOnce(
                new Error("Network error")
            );
            renderComponent();
            fireEvent.change(screen.getByTestId("comment-form-textarea"), {
                target: { value: "Great review!" },
            });
            fireEvent.click(screen.getByTestId("comment-form-submit"));

            await screen.findByTestId("comment-form-api-error");
            expect(mockOnCommentAdded).not.toHaveBeenCalled();
        });

        it("should clear API error on next submit", async () => {
            ReviewService.createComment
                .mockRejectedValueOnce(new Error("First error"))
                .mockResolvedValueOnce({ data: {} });

            renderComponent();
            fireEvent.change(screen.getByTestId("comment-form-textarea"), {
                target: { value: "Text" },
            });
            fireEvent.click(screen.getByTestId("comment-form-submit"));
            await screen.findByTestId("comment-form-api-error");

            fireEvent.change(screen.getByTestId("comment-form-textarea"), {
                target: { value: "Retry text" },
            });
            fireEvent.click(screen.getByTestId("comment-form-submit"));

            await waitFor(() => {
                expect(
                    screen.queryByTestId("comment-form-api-error")
                ).not.toBeInTheDocument();
            });
        });
    });

    describe("submitting state", () => {
        it("should disable submit button while request is pending", async () => {
            ReviewService.createComment.mockReturnValueOnce(
                new Promise(() => {})
            );
            renderComponent();
            fireEvent.change(screen.getByTestId("comment-form-textarea"), {
                target: { value: "Text" },
            });
            fireEvent.click(screen.getByTestId("comment-form-submit"));

            await waitFor(() => {
                expect(screen.getByTestId("comment-form-submit")).toBeDisabled();
            });
        });

        it("should re-enable submit button after request completes", async () => {
            renderComponent();
            fireEvent.change(screen.getByTestId("comment-form-textarea"), {
                target: { value: "Text" },
            });
            fireEvent.click(screen.getByTestId("comment-form-submit"));

            await waitFor(() => {
                expect(screen.getByTestId("comment-form-submit")).not.toBeDisabled();
            });
        });

        it("should prevent double submission via disabled button", async () => {
            ReviewService.createComment.mockReturnValueOnce(
                new Promise(() => {})
            );
            renderComponent();
            fireEvent.change(screen.getByTestId("comment-form-textarea"), {
                target: { value: "Text" },
            });
            fireEvent.click(screen.getByTestId("comment-form-submit"));
            await waitFor(() => {
                expect(screen.getByTestId("comment-form-submit")).toBeDisabled();
            });

            fireEvent.click(screen.getByTestId("comment-form-submit"));
            expect(ReviewService.createComment).toHaveBeenCalledTimes(1);
        });
    });

    describe("reviewId changes", () => {
        it("should use current reviewId in payload", async () => {
            const { rerender } = renderComponent({ reviewId: "1" });
            fireEvent.change(screen.getByTestId("comment-form-textarea"), {
                target: { value: "Text" },
            });

            rerender(
                <CommentForm
                    reviewId="2"
                    onCommentAdded={mockOnCommentAdded}
                />
            );

            fireEvent.click(screen.getByTestId("comment-form-submit"));
            await waitFor(() => {
                expect(ReviewService.createComment).toHaveBeenCalledWith({
                    review: "2",
                    text: "Text",
                });
            });
        });
    });
});