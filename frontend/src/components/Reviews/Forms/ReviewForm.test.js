import {describe, expect, it, jest} from "@jest/globals";
import "@testing-library/jest-dom";
import {render, screen, waitFor} from "@testing-library/react";
import {MemoryRouter} from "react-router-dom";
import userEvent from "@testing-library/user-event";

import AxiosInstance from "../../AxiosInstance";
import ReviewForm from "./ReviewForm";

jest.mock("../../AxiosInstance");

describe("ReviewForm component", () => {
    const albumId = 1;
    const mockOnReviewAdded = jest.fn();

    const renderComponent = (props = {}) => {
        return (
            render(
                <MemoryRouter>
                    <ReviewForm
                        albumId={albumId}
                        onReviewAdded={mockOnReviewAdded}
                        {...props}
                    />
                </MemoryRouter>
            )
        )
    }

    it('should render all form fields correctly', () => {
        renderComponent();
        expect(screen.getByTestId("review-title")).toBeInTheDocument();
        expect(screen.getByTestId("review-title-control")).toBeInTheDocument();
        expect(screen.getByTestId("review-type")).toBeInTheDocument();
        expect(screen.getByTestId("review-type-control")).toBeInTheDocument();
        expect(screen.getByTestId("review-text")).toBeInTheDocument();
        expect(screen.getByTestId("review-text-control")).toBeInTheDocument();
        expect(screen.getByTestId("review-submit-btn")).toBeInTheDocument();
    });

    it('should correctly send request when submitting form', async () => {
        renderComponent();

        AxiosInstance.post.mockResolvedValueOnce({data: {}});

        userEvent.type(screen.getByTestId("review-title-control"), "Text title");
        userEvent.selectOptions(screen.getByTestId("review-type-control"), "positive");
        userEvent.type(screen.getByTestId("review-text-control"), "Text text");
        userEvent.click(screen.getByTestId("review-submit-btn"));

        await waitFor(() => {
            expect(AxiosInstance.post).toHaveBeenCalledWith("/api/reviews/", {
                title: 'Text title',
                text: 'Text text',
                type: 'positive',
                album: albumId,
            });
        });

        expect(mockOnReviewAdded).toHaveBeenCalledTimes(1);
    });
})