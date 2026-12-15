import { beforeEach, describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";

import ArtistList from "./ArtistList";
import ArtistService from "../../../services/ArtistService";

jest.mock("../../../services/ArtistService", () => ({
    __esModule: true,
    default: {
        readSimilar: jest.fn(),
        readDiscography: jest.fn(),
    },
}));

describe("ArtistList component", () => {
    const mockDiscography = [
        {
            id: 1,
            name: "Led Zeppelin IV",
            cover: "/media/album_covers/Led_zeppelin.jpg",
            publication_date: "1971-11-08",
            artists: [
                { id: 1, username: "Led Zeppelin" },
            ],
        },
    ];

    const mockSimilar = [
        {
            id: 2,
            username: "Deep Purple",
            avatar: "/media/artist_avatars/deep_purple.jpg",
        },
    ];

    const renderComponent = ({ dataType = "discography", id = "1" } = {}) => {
        const path =
            dataType === "similar"
                ? `/artists/${id}/similar/`
                : `/artists/${id}/discography/`;

        return render(
            <MemoryRouter initialEntries={[path]}>
                <Routes>
                    <Route
                        path="/artists/:id/discography/"
                        element={<ArtistList dataType="discography" />}
                    />
                    <Route
                        path="/artists/:id/similar/"
                        element={<ArtistList dataType="similar" />}
                    />
                </Routes>
            </MemoryRouter>
        );
    };

    beforeEach(() => {
        jest.clearAllMocks();
        ArtistService.readDiscography.mockResolvedValue({ data: mockDiscography });
        ArtistService.readSimilar.mockResolvedValue({ data: mockSimilar });
    });

    it("should render spinner while request is pending", () => {
        ArtistService.readDiscography.mockReturnValueOnce(new Promise(() => {}));
        renderComponent({ dataType: "discography" });
        expect(screen.getByTestId("artist-list-spinner")).toBeInTheDocument();
    });

    it("should render alert if error happened during request", async () => {
        ArtistService.readDiscography.mockRejectedValueOnce(
            new Error("Network error")
        );
        renderComponent({ dataType: "discography" });
        expect(await screen.findByTestId("artist-list-error")).toBeInTheDocument();
    });

    describe("discography mode", () => {
        it("should render 'Дискография' title", async () => {
            renderComponent({ dataType: "discography" });
            expect(await screen.findByText("Дискография")).toBeInTheDocument();
        });

        it("should call readDiscography with correct id", async () => {
            renderComponent({ dataType: "discography", id: "42" });
            await screen.findByText("Led Zeppelin IV");
            expect(ArtistService.readDiscography).toHaveBeenCalledWith("42");
            expect(ArtistService.readSimilar).not.toHaveBeenCalled();
        });

        it("should render album name", async () => {
            renderComponent({ dataType: "discography" });
            expect(await screen.findByText("Led Zeppelin IV")).toBeInTheDocument();
        });

        it("should render album cover with correct src", async () => {
            renderComponent({ dataType: "discography" });
            const cover = await screen.findByRole("img");
            expect(cover).toHaveAttribute(
                "src",
                "http://localhost:8000/media/album_covers/Led_zeppelin.jpg"
            );
        });

        it("should render album artists", async () => {
            renderComponent({ dataType: "discography" });
            expect(await screen.findByText("Led Zeppelin")).toBeInTheDocument();
        });

        it("should render publication year", async () => {
            renderComponent({ dataType: "discography" });
            expect(await screen.findByText("1971")).toBeInTheDocument();
        });

        it("should link album to /albums/{id}/", async () => {
            renderComponent({ dataType: "discography" });
            const title = await screen.findByText("Led Zeppelin IV");
            expect(title.closest("a")).toHaveAttribute("href", "/albums/1/");
        });

        it("should link artist to /artists/{id}/", async () => {
            renderComponent({ dataType: "discography" });
            const artistLink = await screen.findByText("Led Zeppelin");
            expect(artistLink.closest("a")).toHaveAttribute("href", "/artists/1/");
        });
    });

    describe("similar mode", () => {
        it("should render 'Похожие исполнители' title", async () => {
            renderComponent({ dataType: "similar" });
            expect(
                await screen.findByText("Похожие исполнители")
            ).toBeInTheDocument();
        });

        it("should call readSimilar with correct id", async () => {
            renderComponent({ dataType: "similar", id: "42" });
            await screen.findByText("Deep Purple");
            expect(ArtistService.readSimilar).toHaveBeenCalledWith("42");
            expect(ArtistService.readDiscography).not.toHaveBeenCalled();
        });

        it("should render artist username", async () => {
            renderComponent({ dataType: "similar" });
            expect(await screen.findByText("Deep Purple")).toBeInTheDocument();
        });

        it("should render artist avatar with correct src", async () => {
            renderComponent({ dataType: "similar" });
            const avatar = await screen.findByRole("img");
            expect(avatar).toHaveAttribute(
                "src",
                "http://localhost:8000/media/artist_avatars/deep_purple.jpg"
            );
        });

        it("should link artist to /artists/{id}/", async () => {
            renderComponent({ dataType: "similar" });
            const title = await screen.findByText("Deep Purple");
            expect(title.closest("a")).toHaveAttribute("href", "/artists/2/");
        });

        it("should not render publication year or album artists", async () => {
            renderComponent({ dataType: "similar" });
            await screen.findByText("Deep Purple");
            expect(screen.queryByText("1971")).not.toBeInTheDocument();
            expect(screen.queryByText("Led Zeppelin")).not.toBeInTheDocument();
        });
    });
});