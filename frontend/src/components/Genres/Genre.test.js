import { beforeEach, describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";

import Genre from "./Genre";
import GenreService from "../../services/GenreService";

jest.mock("../../services/GenreService", () => ({
    __esModule: true,
    default: {
        readGenre: jest.fn(),
        userGenre: jest.fn(),
        favouriteGenre: jest.fn(),
    },
}));

jest.mock("./GenreItem", () => (props) => (
    <div
        data-testid="genre-item"
        data-genre-id={props.genre.id}
        data-is-authenticated={String(props.isAuthenticated)}
        data-favourite={String(props.userGenreData.favourite)}
    >
        <button
            data-testid="genre-item-favourite-btn"
            onClick={props.onFavouriteClick}
        >
            favourite
        </button>
    </div>
));

jest.mock("../Common/ItemGrids/ItemGrid", () => (props) => (
    <div
        data-testid={`item-grid-${props.kind}`}
        data-item-id={props.itemId}
        data-url-path-name={props.urlPathName}
        data-url-path={props.urlPath}
        data-items-name={props.itemsName}
        data-items-count={props.items.length}
    >
        {props.itemsName}
    </div>
));

describe("Genre component", () => {
    const mockGenre = {
        id: 1,
        name: "Хард-рок",
        description: "Описание хард-рока",
        artists: [
            { id: 1, username: "Led Zeppelin" },
            { id: 2, username: "Deep Purple" },
        ],
        albums: [
            { id: 1, name: "Led Zeppelin IV" },
        ],
    };

    const mockUserGenreData = { favourite: true };

    const renderComponent = ({ id = "1" } = {}) => {
        return render(
            <MemoryRouter initialEntries={[`/genres/${id}/`]}>
                <Routes>
                    <Route path="/genres/:id/" element={<Genre />} />
                </Routes>
            </MemoryRouter>
        );
    };

    beforeEach(() => {
        localStorage.clear();
        jest.resetAllMocks();

        GenreService.readGenre.mockResolvedValue({ data: mockGenre });
        GenreService.userGenre.mockResolvedValue({ data: mockUserGenreData });
        GenreService.favouriteGenre.mockResolvedValue({});
    });

    describe("loading state", () => {
        it("should render spinner while readGenre is pending", () => {
            GenreService.readGenre.mockReturnValueOnce(new Promise(() => {}));
            renderComponent();
            expect(screen.getByTestId("genre-spinner")).toBeInTheDocument();
            expect(screen.queryByTestId("genre-card")).not.toBeInTheDocument();
        });

        it("should hide spinner after successful load", async () => {
            renderComponent();
            await screen.findByTestId("genre-card");
            expect(screen.queryByTestId("genre-spinner")).not.toBeInTheDocument();
        });
    });

    describe("error handling", () => {
        it("should render error alert if readGenre fails", async () => {
            GenreService.readGenre.mockRejectedValueOnce(
                new Error("Network error")
            );
            renderComponent();
            expect(await screen.findByTestId("genre-error")).toBeInTheDocument();
            expect(screen.queryByTestId("genre-card")).not.toBeInTheDocument();
        });

        it("should render error alert if userGenre fails (authenticated)", async () => {
            localStorage.setItem("auth_token", "token");
            GenreService.userGenre.mockRejectedValueOnce(
                new Error("User genre error")
            );
            renderComponent();
            expect(await screen.findByTestId("genre-error")).toBeInTheDocument();
        });

        it("should render error alert if favouriteGenre fails", async () => {
            localStorage.setItem("auth_token", "token");
            GenreService.favouriteGenre.mockRejectedValueOnce(
                new Error("Favourite failed")
            );
            renderComponent();
            await screen.findByTestId("genre-card");
            fireEvent.click(screen.getByTestId("genre-item-favourite-btn"));
            expect(await screen.findByTestId("genre-error")).toBeInTheDocument();
        });
    });

    describe("successful rendering", () => {
        it("should render genre card after load", async () => {
            renderComponent();
            expect(await screen.findByTestId("genre-card")).toBeInTheDocument();
        });

        it("should render GenreItem with correct genre", async () => {
            renderComponent();
            const item = await screen.findByTestId("genre-item");
            expect(item).toHaveAttribute("data-genre-id", "1");
        });

        it("should render two ItemGrids (artists and albums)", async () => {
            renderComponent();
            await screen.findByTestId("genre-card");
            expect(screen.getByTestId("item-grid-artists")).toBeInTheDocument();
            expect(screen.getByTestId("item-grid-albums")).toBeInTheDocument();
        });

        it("should pass correct props to artists ItemGrid", async () => {
            renderComponent();
            const grid = await screen.findByTestId("item-grid-artists");
            expect(grid).toHaveAttribute("data-item-id", "1");
            expect(grid).toHaveAttribute("data-url-path-name", "genre");
            expect(grid).toHaveAttribute("data-url-path", "artists");
            expect(grid).toHaveAttribute("data-items-name", "Исполнители");
            expect(grid).toHaveAttribute("data-items-count", "2");
        });

        it("should pass correct props to albums ItemGrid", async () => {
            renderComponent();
            const grid = await screen.findByTestId("item-grid-albums");
            expect(grid).toHaveAttribute("data-item-id", "1");
            expect(grid).toHaveAttribute("data-url-path-name", "genre");
            expect(grid).toHaveAttribute("data-url-path", "albums");
            expect(grid).toHaveAttribute("data-items-name", "Альбомы");
            expect(grid).toHaveAttribute("data-items-count", "1");
        });

        it("should call readGenre with id from route", async () => {
            renderComponent({ id: "42" });
            await screen.findByTestId("genre-card");
            expect(GenreService.readGenre).toHaveBeenCalledWith("42");
        });
    });

    describe("authentication flow", () => {
        it("should not call userGenre when not authenticated", async () => {
            renderComponent();
            await screen.findByTestId("genre-card");
            expect(GenreService.userGenre).not.toHaveBeenCalled();
        });

        it("should call userGenre when authenticated", async () => {
            localStorage.setItem("auth_token", "token");
            renderComponent();
            await screen.findByTestId("genre-card");
            expect(GenreService.userGenre).toHaveBeenCalledWith("1");
        });

        it("should pass isAuthenticated=true to GenreItem when token present", async () => {
            localStorage.setItem("auth_token", "token");
            renderComponent();
            const item = await screen.findByTestId("genre-item");
            expect(item).toHaveAttribute("data-is-authenticated", "true");
        });

        it("should pass favourite from userGenreData to GenreItem", async () => {
            localStorage.setItem("auth_token", "token");
            GenreService.userGenre.mockResolvedValueOnce({
                data: { favourite: true },
            });
            renderComponent();
            await screen.findByTestId("genre-card");
            await waitFor(() => {
                expect(screen.getByTestId("genre-item")).toHaveAttribute(
                    "data-favourite",
                    "true"
                );
            });
        });
    });

    describe("favourite action", () => {
        it("should call favouriteGenre(id) when favourite button clicked", async () => {
            localStorage.setItem("auth_token", "token");
            renderComponent();
            await screen.findByTestId("genre-card");
            fireEvent.click(screen.getByTestId("genre-item-favourite-btn"));
            expect(GenreService.favouriteGenre).toHaveBeenCalledWith("1");
        });

        it("should optimistically toggle favourite before request resolves", async () => {
            localStorage.setItem("auth_token", "token");
            GenreService.userGenre.mockResolvedValueOnce({
                data: { favourite: false },
            });
            renderComponent();
            await screen.findByTestId("genre-card");
            await waitFor(() => {
                expect(screen.getByTestId("genre-item")).toHaveAttribute(
                    "data-favourite",
                    "false"
                );
            });

            fireEvent.click(screen.getByTestId("genre-item-favourite-btn"));

            await waitFor(() => {
                expect(screen.getByTestId("genre-item")).toHaveAttribute(
                    "data-favourite",
                    "true"
                );
            });
        });

        it("should not call favouriteGenre on mount without interaction", async () => {
            localStorage.setItem("auth_token", "token");
            renderComponent();
            await screen.findByTestId("genre-card");
            expect(GenreService.favouriteGenre).not.toHaveBeenCalled();
        });
    });
});