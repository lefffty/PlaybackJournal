import { beforeEach, describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import Artists from "./Artists";
import ArtistService from "../../services/ArtistService";

jest.mock("../../services/ArtistService", () => ({
    __esModule: true,
    default: {
        readArtists: jest.fn(),
    },
}));

describe("Artists component", () => {
    const mockArtists = {
        count: 1,
        next: null,
        previous: null,
        results: [
            {
                id: 1,
                username: "Led Zeppelin",
                avatar: "http://localhost:8000/media/artist_avatars/led_zeppelin.jpg",
            },
        ],
    };

    const renderComponent = (props = {}) => {
        return render(
            <MemoryRouter>
                <Artists {...props} />
            </MemoryRouter>
        );
    };

    beforeEach(() => {
        ArtistService.readArtists.mockResolvedValue({
            data: mockArtists,
        });
    });

    it("should render alert if error happened during request", async () => {
        ArtistService.readArtists.mockRejectedValue(new Error("Network error"));
        renderComponent();
        expect(await screen.findByTestId("artists-error")).toBeInTheDocument();
    });

    it("should render spinner if request takes too long", () => {
        renderComponent();
        expect(screen.getByTestId("artists-spinner")).toBeInTheDocument();
    });

    it("should correctly render pagination components", async () => {
        renderComponent();
        expect(await screen.findAllByTestId("pagination")).toHaveLength(2);
    });

    it("should correctly render artists components", async () => {
        renderComponent();
        expect(await screen.findAllByTestId("artist-list-item")).toHaveLength(1);
    });
});