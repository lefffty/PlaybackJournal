import { describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import ProfileListLink from "./ProfileListLink";

describe("ProfileListLink component", () => {
    const defaultProps = {
        link: "/profile/favourite/albums",
        cardText: "Любимые",
        md: 3,
    };

    const renderComponent = (props = {}) =>
        render(
            <MemoryRouter>
                <ProfileListLink {...defaultProps} {...props} />
            </MemoryRouter>
        );

    describe("rendering", () => {
        it("should render column with correct md class", () => {
            renderComponent();
            expect(
                screen.getByTestId("profile-list-link-col-Любимые")
            ).toHaveClass("col-md-3");
        });

        it("should render cardText inside the link", () => {
            renderComponent();
            expect(screen.getByText("Любимые")).toBeInTheDocument();
        });

        it("should render exactly one link", () => {
            renderComponent();
            expect(screen.getAllByRole("link")).toHaveLength(1);
        });

        it("should set correct href on the link", () => {
            renderComponent({ link: "/some/path" });
            const link = screen.getByTestId("profile-list-link-Любимые");
            expect(link).toHaveAttribute("href", "/some/path");
        });

        it("should use cardText in data-testid for distinguishing", () => {
            renderComponent({ cardText: "Оценки" });
            expect(
                screen.getByTestId("profile-list-link-Оценки")
            ).toBeInTheDocument();
        });
    });

    describe("different md values", () => {
        it("should apply md=2", () => {
            renderComponent({ md: 2, cardText: "Оценки" });
            expect(
                screen.getByTestId("profile-list-link-col-Оценки")
            ).toHaveClass("col-md-2");
        });

        it("should apply md=5", () => {
            renderComponent({ md: 5, cardText: "Оценки" });
            expect(
                screen.getByTestId("profile-list-link-col-Оценки")
            ).toHaveClass("col-md-5");
        });
    });
});