import { describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import GenreListItem from "./GenreListItem";

describe("GenreListItem component", () => {
    const genre = {
        id: 1,
        name: "Хард-рок",
        description:
            "Хард-рок или хеви-рок — жанр рок-музыки, характеризующийся выделенной ролью ритм-секции.",
    };

    const renderComponent = (props = {}) => {
        return render(
            <MemoryRouter>
                <GenreListItem genre={genre} {...props} />
            </MemoryRouter>
        );
    };

    describe("content", () => {
        it("should render genre name", () => {
            renderComponent();
            expect(screen.getByText("Хард-рок")).toBeInTheDocument();
        });

        it("should render genre description", () => {
            renderComponent();
            expect(
                screen.getByText(/Хард-рок или хеви-рок — жанр рок-музыки/)
            ).toBeInTheDocument();
        });

        it("should render empty description without errors", () => {
            renderComponent({
                genre: { ...genre, description: "" },
            });
            expect(screen.getByText("Хард-рок")).toBeInTheDocument();
        });
    });

    describe("link", () => {
        it("should render link pointing to the genre page", () => {
            renderComponent();
            const link = screen.getByRole("link", { name: "Хард-рок" });
            expect(link).toHaveAttribute("href", "/genres/1/");
        });

        it("should build href with the given genre id", () => {
            renderComponent({
                genre: { ...genre, id: 42 },
            });
            const link = screen.getByRole("link", { name: "Хард-рок" });
            expect(link).toHaveAttribute("href", "/genres/42/");
        });

        it("should have only one link per item", () => {
            renderComponent();
            expect(screen.getAllByRole("link")).toHaveLength(1);
        });
    });

    describe("card", () => {
        it("should render genre list item card", () => {
            renderComponent();
            expect(screen.getByTestId("genre-list-item")).toBeInTheDocument();
        });
    });
});