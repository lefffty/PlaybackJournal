import { beforeEach, describe, expect, it, jest } from "@jest/globals";
import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";

import GenreItem from "./GenreItem";

jest.mock("../Common/HeartIcon/HeartIcon", () => (props) => (
    <button
        data-testid="heart-icon"
        data-initial-value={String(props.initialValue)}
        onClick={props.onClick}
    >
        heart
    </button>
));

describe("GenreItem component", () => {
    const mockGenre = {
        id: 1,
        name: "Хард-рок",
        description:
            "Хард-рок или хеви-рок — жанр рок-музыки, характеризующийся выделенной ролью ритм-секции.",
    };

    const mockUserGenreData = {
        favourite: true,
    };

    const mockOnFavouriteClick = jest.fn();

    const defaultProps = {
        genre: mockGenre,
        isAuthenticated: true,
        userGenreData: mockUserGenreData,
        onFavouriteClick: mockOnFavouriteClick,
    };

    const renderComponent = (props = {}) =>
        render(<GenreItem {...defaultProps} {...props} />);

    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe("genre content", () => {
        it("should render genre name", () => {
            renderComponent();
            expect(screen.getByText("Хард-рок")).toBeInTheDocument();
        });

        it("should render genre description when present", () => {
            renderComponent();
            expect(
                screen.getByText(/Хард-рок или хеви-рок/)
            ).toBeInTheDocument();
        });

        it("should render fallback text when description is null", () => {
            renderComponent({
                genre: { ...mockGenre, description: null },
            });
            expect(screen.getByText("Описания пока нет")).toBeInTheDocument();
            expect(
                screen.queryByText(/Хард-рок или хеви-рок/)
            ).not.toBeInTheDocument();
        });

        it("should render fallback text when description is empty string", () => {
            renderComponent({
                genre: { ...mockGenre, description: "" },
            });
            expect(screen.getByText("Описания пока нет")).toBeInTheDocument();
        });

        it("should render fallback text when description is undefined", () => {
            const { description, ...genreWithoutDescription } = mockGenre;
            renderComponent({ genre: genreWithoutDescription });
            expect(screen.getByText("Описания пока нет")).toBeInTheDocument();
        });
    });

    describe("heart icon (authentication)", () => {
        it("should render HeartIcon when isAuthenticated is true", () => {
            renderComponent({ isAuthenticated: true });
            expect(screen.getByTestId("heart-icon")).toBeInTheDocument();
        });

        it("should not render HeartIcon when isAuthenticated is false", () => {
            renderComponent({ isAuthenticated: false });
            expect(screen.queryByTestId("heart-icon")).not.toBeInTheDocument();
        });

        it("should pass favourite from userGenreData to HeartIcon", () => {
            renderComponent({
                userGenreData: { favourite: true },
            });
            expect(screen.getByTestId("heart-icon")).toHaveAttribute(
                "data-initial-value",
                "true"
            );
        });

        it("should pass favourite=false to HeartIcon when favourite is false", () => {
            renderComponent({
                userGenreData: { favourite: false },
            });
            expect(screen.getByTestId("heart-icon")).toHaveAttribute(
                "data-initial-value",
                "false"
            );
        });

        it("should call onFavouriteClick when HeartIcon is clicked", () => {
            renderComponent();
            fireEvent.click(screen.getByTestId("heart-icon"));
            expect(mockOnFavouriteClick).toHaveBeenCalledTimes(1);
        });

        it("should not call onFavouriteClick when HeartIcon is not rendered", () => {
            renderComponent({ isAuthenticated: false });
            expect(mockOnFavouriteClick).not.toHaveBeenCalled();
        });
    });
});