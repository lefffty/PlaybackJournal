import { beforeEach, describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";

import GenreList from "./GenreList";
import GenreService from "../../../services/GenreService";

jest.mock("../../../services/GenreService", () => ({
    __esModule: true,
    default: {
        fetchGenreAlbums: jest.fn(),
        fetchGenreArtists: jest.fn(),
    },
}));

describe("GenreList component", () => {
    const mockAlbums = [
        {
            id: 1,
            name: "Led Zeppelin IV",
            cover: "/media/album_covers/led_zeppelin.jpg",
            publication_date: "1971-11-08",
            artists: [
                { id: 1, username: "Led Zeppelin" },
                { id: 2, username: "Robert Plant" },
            ],
        },
    ];

    const mockArtists = [
        {
            id: 1,
            username: "Led Zeppelin",
            avatar: "/media/artist_avatars/led_zeppelin.jpg",
        },
        {
            id: 2,
            username: "Deep Purple",
            avatar: "/media/artist_avatars/deep_purple.jpg",
        },
    ];

    const renderComponent = ({
        listType = "genreAlbums",
        id = "1",
        cardTitle = "Альбомы",
    } = {}) => {
        return render(
            <MemoryRouter initialEntries={[`/genre/${id}/`]}>
                <Routes>
                    <Route
                        path="/genre/:id/"
                        element={
                            <GenreList listType={listType} cardTitle={cardTitle} />
                        }
                    />
                </Routes>
            </MemoryRouter>
        );
    };

    beforeEach(() => {
        jest.clearAllMocks();
        GenreService.fetchGenreAlbums.mockResolvedValue({ data: mockAlbums });
        GenreService.fetchGenreArtists.mockResolvedValue({ data: mockArtists });
    });

    describe("fetching", () => {
        it("should call fetchGenreAlbums with id when listType is genreAlbums", async () => {
            renderComponent({ listType: "genreAlbums", id: "42" });
            await waitFor(() => {
                expect(GenreService.fetchGenreAlbums).toHaveBeenCalledWith("42");
            });
            expect(GenreService.fetchGenreArtists).not.toHaveBeenCalled();
        });

        it("should call fetchGenreArtists with id when listType is genreArtists", async () => {
            renderComponent({ listType: "genreArtists", id: "42" });
            await waitFor(() => {
                expect(GenreService.fetchGenreArtists).toHaveBeenCalledWith("42");
            });
            expect(GenreService.fetchGenreAlbums).not.toHaveBeenCalled();
        });
    });

    describe("albums mode (genreAlbums)", () => {
        it("should render card title", async () => {
            renderComponent({ listType: "genreAlbums", cardTitle: "Альбомы" });
            expect(await screen.findByText("Альбомы")).toBeInTheDocument();
        });

        it("should render album name", async () => {
            renderComponent({ listType: "genreAlbums" });
            expect(await screen.findByText("Led Zeppelin IV")).toBeInTheDocument();
        });

        it("should render album cover with correct src", async () => {
            renderComponent({ listType: "genreAlbums" });
            const img = await screen.findByRole("img");
            expect(img).toHaveAttribute(
                "src",
            );
        });

        it("should render album artists", async () => {
            renderComponent({ listType: "genreAlbums" });
            expect(await screen.findByText("Led Zeppelin")).toBeInTheDocument();
            expect(screen.getByText("Robert Plant")).toBeInTheDocument();
        });

        it("should render album publication year", async () => {
            renderComponent({ listType: "genreAlbums" });
            expect(await screen.findByText("1971")).toBeInTheDocument();
        });

        it("should link album title to /albums/{id}/", async () => {
            renderComponent({ listType: "genreAlbums" });
            const link = await screen.findByRole("link", {
                name: "Led Zeppelin IV",
            });
            expect(link).toHaveAttribute("href", "/albums/1/");
        });

        it("should link each artist to /artists/{id}/", async () => {
            renderComponent({ listType: "genreAlbums" });
            const artistLink1 = await screen.findByRole("link", {
                name: "Led Zeppelin",
            });
            expect(artistLink1).toHaveAttribute("href", "/artists/1/");

            const artistLink2 = screen.getByRole("link", { name: "Robert Plant" });
            expect(artistLink2).toHaveAttribute("href", "/artists/2/");
        });

        it("should render 4 links per album (cover, title, 2 artists)", async () => {
            renderComponent({ listType: "genreAlbums" });
            await screen.findByText("Led Zeppelin IV");
            const links = screen.getAllByRole("link");
            expect(links).toHaveLength(4);
        });
    });

    describe("artists mode (genreArtists)", () => {
        it("should render card title", async () => {
            renderComponent({
                listType: "genreArtists",
                cardTitle: "Исполнители",
            });
            expect(await screen.findByText("Исполнители")).toBeInTheDocument();
        });

        it("should render artist usernames", async () => {
            renderComponent({ listType: "genreArtists" });
            expect(await screen.findByText("Led Zeppelin")).toBeInTheDocument();
            expect(screen.getByText("Deep Purple")).toBeInTheDocument();
        });

        it("should render artist avatars with correct src", async () => {
            renderComponent({ listType: "genreArtists" });
            const imgs = await screen.findAllByRole("img");
            expect(imgs).toHaveLength(2);
            expect(imgs[0]).toHaveAttribute(
                "src",
            );
            expect(imgs[1]).toHaveAttribute(
                "src",
            );
        });

        it("should link artist to /artists/{id}/", async () => {
            renderComponent({ listType: "genreArtists" });
            const link = await screen.findByRole("link", { name: "Led Zeppelin" });
            expect(link).toHaveAttribute("href", "/artists/1/");
        });

        it("should not render publication year", async () => {
            renderComponent({ listType: "genreArtists" });
            await screen.findByText("Led Zeppelin");
            expect(screen.queryByText("1971")).not.toBeInTheDocument();
        });

        it("should render only 2 links per artist (cover + title)", async () => {
            renderComponent({ listType: "genreArtists" });
            await screen.findByText("Led Zeppelin");
            const links = screen.getAllByRole("link");
            expect(links).toHaveLength(4);
        });
    });

    describe("error state", () => {
        it("should render error message if fetch fails", async () => {
            GenreService.fetchGenreAlbums.mockRejectedValueOnce(
                new Error("Network error")
            );
            renderComponent({ listType: "genreAlbums" });
            expect(await screen.findByText(/Error:/)).toBeInTheDocument();
        });

        it("should render error message if artists fetch fails", async () => {
            GenreService.fetchGenreArtists.mockRejectedValueOnce(
                new Error("Artists error")
            );
            renderComponent({ listType: "genreArtists" });
            expect(await screen.findByText(/Error:/)).toBeInTheDocument();
        });
    });
});