import { beforeEach, describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";

import ReviewDetail from "./ReviewDetail";
import ReviewService from "../../services/ReviewService";

jest.mock("../../services/ReviewService", () => ({
    __esModule: true,
    default: {
        fetchReview: jest.fn(),
        fetchComments: jest.fn(),
    },
}));

jest.mock("./Review", () => (props) => (
    <div
        data-testid="review"
        data-review-id={props.review.id}
        data-album-id={String(props.albumId ?? "")}
    >
        review
    </div>
));

jest.mock("./Comments", () => (props) => (
    <div
        data-testid="comments"
        data-comments-count={String(props.comments.length)}
    >
        comments
    </div>
));

jest.mock("./Forms/CommentForm", () => (props) => (
    <div
        data-testid="comment-form"
        data-review-id={props.reviewId}
    >
        <button
            data-testid="comment-form-submit"
            onClick={props.onCommentAdded}
        >
            submit
        </button>
    </div>
));

describe("ReviewDetail component", () => {
    const mockReview = {
        id: 1,
        title: "Test review",
        text: "Test text",
        type: "positive",
        author: { id: 2, username: "test_user", avatar: "/a.jpg" },
        album: 5,
        useful_count: 0,
        not_useful_count: 0,
        reaction: "",
        updated_at: "2023-10-15T00:00:00Z",
    };

    const mockComments = [
        { id: 1, text: "First comment", author: { username: "user1" } },
        { id: 2, text: "Second comment", author: { username: "user2" } },
    ];

    const renderComponent = ({ reviewId = "1" } = {}) => {
        return render(
            <MemoryRouter initialEntries={[`/albums/5/reviews/${reviewId}/`]}>
                <Routes>
                    <Route
                        path="/albums/:albumId/reviews/:reviewId/"
                        element={<ReviewDetail />}
                    />
                </Routes>
            </MemoryRouter>
        );
    };

    beforeEach(() => {
        localStorage.clear();
        jest.resetAllMocks();

        ReviewService.fetchReview.mockResolvedValue({ data: mockReview });
        ReviewService.fetchComments.mockResolvedValue({ data: mockComments });
    });

    describe("loading state", () => {
        it("should render spinner while fetchReview is pending", () => {
            ReviewService.fetchReview.mockReturnValueOnce(new Promise(() => {}));
            renderComponent();
            expect(
                screen.getByTestId("review-detail-spinner")
            ).toBeInTheDocument();
        });

        it("should hide spinner after successful load", async () => {
            renderComponent();
            await screen.findByTestId("review-detail");
            expect(
                screen.queryByTestId("review-detail-spinner")
            ).not.toBeInTheDocument();
        });
    });

    describe("error handling", () => {
        it("should render error alert if fetchReview fails", async () => {
            ReviewService.fetchReview.mockRejectedValueOnce(
                new Error("Network error")
            );
            renderComponent();
            expect(
                await screen.findByTestId("review-detail-error")
            ).toBeInTheDocument();
            expect(screen.queryByTestId("review-detail")).not.toBeInTheDocument();
        });

        it("should render error alert if fetchComments fails", async () => {
            ReviewService.fetchComments.mockRejectedValueOnce(
                new Error("Comments error")
            );
            renderComponent();
            expect(
                await screen.findByTestId("review-detail-error")
            ).toBeInTheDocument();
        });
    });

    describe("successful rendering", () => {
        it("should render Review with correct review prop", async () => {
            renderComponent();
            const review = await screen.findByTestId("review");
            expect(review).toHaveAttribute("data-review-id", "1");
        });

        it("should render Comments with correct comments prop", async () => {
            renderComponent();
            const comments = await screen.findByTestId("comments");
            await waitFor(() => {
                expect(comments).toHaveAttribute("data-comments-count", "2");
            });
        });

        it("should render comments count in header", async () => {
            renderComponent();
            expect(await screen.findByText("Комментарии (2)")).toBeInTheDocument();
        });

        it("should render comments count as 0 when no comments", async () => {
            ReviewService.fetchComments.mockResolvedValueOnce({ data: [] });
            renderComponent();
            expect(await screen.findByText("Комментарии (0)")).toBeInTheDocument();
        });
    });

    describe("fetching", () => {
        it("should call fetchReview and fetchComments with reviewId from URL", async () => {
            renderComponent({ reviewId: "42" });
            await screen.findByTestId("review-detail");
            expect(ReviewService.fetchReview).toHaveBeenCalledWith("42");
            expect(ReviewService.fetchComments).toHaveBeenCalledWith("42");
        });

        it("should call both services once on mount", async () => {
            renderComponent();
            await screen.findByTestId("review-detail");
            expect(ReviewService.fetchReview).toHaveBeenCalledTimes(1);
            expect(ReviewService.fetchComments).toHaveBeenCalledTimes(1);
        });
    });

    describe("CommentForm visibility", () => {
        it("should render CommentForm when authenticated", async () => {
            localStorage.setItem("auth_token", "token");
            renderComponent();
            expect(
                await screen.findByTestId("comment-form")
            ).toBeInTheDocument();
        });

        it("should not render CommentForm when not authenticated", async () => {
            renderComponent();
            await screen.findByTestId("review-detail");
            expect(screen.queryByTestId("comment-form")).not.toBeInTheDocument();
        });

        it("should pass reviewId to CommentForm", async () => {
            localStorage.setItem("auth_token", "token");
            renderComponent({ reviewId: "42" });
            const form = await screen.findByTestId("comment-form");
            expect(form).toHaveAttribute("data-review-id", "42");
        });
    });

    describe("comment added flow", () => {
        it("should re-fetch comments when comment is added", async () => {
            localStorage.setItem("auth_token", "token");
            renderComponent();
            await screen.findByTestId("comment-form");

            expect(ReviewService.fetchComments).toHaveBeenCalledTimes(1);

            fireEvent.click(screen.getByTestId("comment-form-submit"));

            await waitFor(() => {
                expect(ReviewService.fetchComments).toHaveBeenCalledTimes(2);
            });
        });

        it("should update comments count after comment is added", async () => {
            localStorage.setItem("auth_token", "token");
            ReviewService.fetchComments
                .mockResolvedValueOnce({ data: mockComments })
                .mockResolvedValueOnce({
                    data: [...mockComments, { id: 3, text: "New comment" }],
                });

            renderComponent();
            expect(await screen.findByText("Комментарии (2)")).toBeInTheDocument();

            fireEvent.click(screen.getByTestId("comment-form-submit"));

            expect(await screen.findByText("Комментарии (3)")).toBeInTheDocument();
        });

        it("should not re-fetch review when comment is added", async () => {
            localStorage.setItem("auth_token", "token");
            renderComponent();
            await screen.findByTestId("comment-form");

            expect(ReviewService.fetchReview).toHaveBeenCalledTimes(1);

            fireEvent.click(screen.getByTestId("comment-form-submit"));

            await waitFor(() => {
                expect(ReviewService.fetchComments).toHaveBeenCalledTimes(2);
            });
            expect(ReviewService.fetchReview).toHaveBeenCalledTimes(1);
        });
    });
});