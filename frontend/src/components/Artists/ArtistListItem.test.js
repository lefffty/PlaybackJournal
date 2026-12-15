import { describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import ArtistListItem from "./ArtistListItem";

describe("ArtistListItem component", () => {
    const artist = {
        id: 1,
        username: "Led Zeppelin",
        avatar: "http://localhost:8000/media/artist_avatars/led_zeppelin.jpg",
    };

    const renderComponent = (props = {}) => {
        return render(
            <MemoryRouter>
                <ArtistListItem artist={artist} {...props} />
            </MemoryRouter>
        );
    };

    it("should correctly render artist cover", () => {
        renderComponent();
        expect(screen.getByTestId("artist-list-item-cover")).toBeInTheDocument();
    });

    it("should correctly render artist title", () => {
        renderComponent();
        expect(screen.getByTestId("artist-list-item-title")).toBeInTheDocument();
    });

    it("should display artist username in title", () => {
        renderComponent();
        expect(screen.getByTestId("artist-list-item-title")).toHaveTextContent(
            "Led Zeppelin"
        );
    });

    it("should set correct src for artist cover", () => {
        renderComponent();
        expect(screen.getByTestId("artist-list-item-cover")).toHaveAttribute(
            "src",
            "http://localhost:8000/media/artist_avatars/led_zeppelin.jpg"
        );
    });

    it("should render links pointing to the artist page", () => {
        renderComponent();
        const links = screen.getAllByRole("link");
        expect(links).toHaveLength(2);
        links.forEach((link) => {
            expect(link).toHaveAttribute("href", "/artists/1/");
        });
    });
});