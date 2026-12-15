import {describe, expect, it} from "@jest/globals";
import "@testing-library/jest-dom";
import {render, screen} from "@testing-library/react";
import {MemoryRouter} from "react-router-dom";

import PlaylistListItem from "./PlaylistListItem";


describe("PlaylistListItem component", () => {
    const mockPlaylist = {  
        id: 1,
        author: {
            "id": 2,
            "avatar": "/media/user_avatars/brigante_1vw3ZEA.jpg",
            "username": "admin"
        },
        name: "Любимые треки: подборка от разработчиков",
        description: "Любимые треки",
        cover: "http://localhost:8000/media/default_images/default%20playlist%20cover.jpg",
    };

    const renderComponent = (props = {}) => {
        return render(
            <MemoryRouter>
                <PlaylistListItem playlist={mockPlaylist}/>
            </MemoryRouter>
        )
    }

    it("should correctly render playlist item cover", () => {
        renderComponent();
        expect(screen.getByTestId("playlist-list-item-cover")).toBeInTheDocument();
    });

    it("should correctly render playlist item name", () => {
        renderComponent();
        expect(screen.getByTestId("playlist-list-item-name")).toBeInTheDocument();
    });

    it("should correctly render playlist item username", () => {
        renderComponent();
        expect(screen.getByTestId("playlist-list-item-username")).toBeInTheDocument();
    });

    it("should correctly render playlist item description", () => {
        renderComponent();
        expect(screen.getByTestId("playlist-list-item-description")).toBeInTheDocument();
    });
});