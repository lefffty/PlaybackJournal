import {beforeEach, describe, expect, it} from "@jest/globals";
import "@testing-library/jest-dom";
import {render, screen} from "@testing-library/react";
import {MemoryRouter, Route, Routes} from "react-router-dom";

import Artist from "./Artist";
import artistService from "../../services/ArtistService";

jest.mock("../../services/ArtistService", () => ({
    __esModule: true,
    default: {
        userArtist: jest.fn(),
        readArtist: jest.fn(),
    }
}));

describe("Artist component", () => {
    const mockReadArtistResponse = {
        id: 1,
        username: "Rock group",
        description: "Description",
        avatar: "http://localhost:8000/media/artist_avatars/led_zeppelin.jpg",
        genres: [
            {id: 1, name: "name"},
        ],
        albums: [
            {id: 1, name: "Album 1", cover: "Album Cover"},
        ],
        similar: [
            {id: 1, username: "Artist 1", avatar: "Artist avatar"},
        ]
    };
    const mockUserArtistResponse = {
        favourite: true,
    };

    const renderComponent = (props = {}) => {
        return render(
            <MemoryRouter initialEntries={["/artists/1/"]}>
                <Routes>
                    <Route path="/artists/:id/" element={<Artist {...props} />} />
                </Routes>
            </MemoryRouter>,
        )
    };

    beforeEach(() => {
        artistService.readArtist.mockResolvedValue({
            data: mockReadArtistResponse
        });
        artistService.userArtist.mockResolvedValue({
            data: mockUserArtistResponse
        });
    });

    it("should render artist item component", async () => {
        renderComponent();
        expect(await screen.findByTestId("artist-item")).toBeInTheDocument();
    });
    it("should render artist discography list component", async () => {
        renderComponent();
        expect(await screen.findByTestId("item-grid-discography")).toBeInTheDocument();
    });
    it("should render artist similar list component", async () => {
        renderComponent();
        expect(await screen.findByTestId("item-grid-similar")).toBeInTheDocument();
    });
});