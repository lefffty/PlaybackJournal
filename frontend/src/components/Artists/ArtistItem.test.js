import {describe, expect, it, jest} from "@jest/globals";
import "@testing-library/jest-dom";
import {render, screen} from "@testing-library/react";
import {MemoryRouter} from "react-router-dom";

import ArtistItem from "./ArtistItem";


describe("ArtistItem component", () => {
    const artist = {
        id: 1,
        username: "Rock group",
        description: "Description",
        avatar: "http://localhost:8000/media/artist_avatars/led_zeppelin.jpg",
        genres: [
            {id: 1, name: "name"},
        ]
    };
    const userArtistData = {
        favourite: true,
    };
    const mockOnFavouriteClick = jest.fn();

    const renderComponent = (props = {}) => {
        return render(
            <MemoryRouter>
                <ArtistItem
                    artist={artist}
                    userArtistData={userArtistData}
                    isAuthenticated={true}
                    onFavouriteClick={mockOnFavouriteClick}
                    {...props}
                />
            </MemoryRouter>
        )
    }

    it("should render artist avatar", () => {
        renderComponent();
        const avatar = screen.getByTestId("artist-item-avatar");
        expect(avatar).toBeInTheDocument();
    });
    it("should render artist username", () => {
        renderComponent();
        const username = screen.getByTestId("artist-item-username");
        expect(username).toBeInTheDocument();
        expect(username).toHaveTextContent(artist.username)
    });
    it("should render artist description", () => {
        renderComponent();
        const description = screen.getByTestId("artist-item-description")
        expect(description).toBeInTheDocument();
        expect(description).toHaveTextContent(artist.description);
    });
    it("should render artist genres", () => {
        renderComponent();
        const genres = screen.getAllByTestId("artist-item-genre");
        expect(genres).toHaveLength(1);
    });
    it("should render artist heart icon", () => {
        renderComponent();
        const heartIcon = screen.getByTestId("heart-icon");
        expect(heartIcon).toBeInTheDocument();
    });
});