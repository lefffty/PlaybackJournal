import { describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import PlaylistSongsList from "./PlaylistSongsList";

describe("PlaylistSongsList component", () => {
    const mockSongs = [
        {
            id: 1,
            name: "Black Dog",
            duration: "00:04:54",
        },
        {
            id: 2,
            name: "Rock and Roll",
            duration: "00:03:40",
        },
        {
            id: 3,
            name: "Stairway to Heaven",
            duration: "00:08:02",
        },
    ];

    const renderComponent = (props = {}) => {
        return render(
            <MemoryRouter>
                <PlaylistSongsList songs={mockSongs} {...props} />
            </MemoryRouter>
        );
    };

    describe("content", () => {
        it("should render playlist songs list container", () => {
            renderComponent();
            expect(
                screen.getByTestId("playlist-songs-list")
            ).toBeInTheDocument();
        });

        it("should render 'Список песен:' title", () => {
            renderComponent();
            expect(screen.getByText("Список песен:")).toBeInTheDocument();
        });

        it("should render all songs", () => {
            renderComponent();
            expect(screen.getAllByTestId("playlist-song-item")).toHaveLength(3);
        });

        it("should render empty list when songs is empty", () => {
            renderComponent({ songs: [] });
            expect(
                screen.queryAllByTestId("playlist-song-item")
            ).toHaveLength(0);
            // заголовок всё равно должен остаться
            expect(screen.getByText("Список песен:")).toBeInTheDocument();
        });
    });

    describe("song item", () => {
        it("should render song name", () => {
            renderComponent();
            expect(screen.getByText("Black Dog")).toBeInTheDocument();
            expect(screen.getByText("Rock and Roll")).toBeInTheDocument();
            expect(screen.getByText("Stairway to Heaven")).toBeInTheDocument();
        });

        it("should render song duration", () => {
            renderComponent();
            expect(screen.getByText("00:04:54")).toBeInTheDocument();
            expect(screen.getByText("00:03:40")).toBeInTheDocument();
            expect(screen.getByText("00:08:02")).toBeInTheDocument();
        });

        it("should render song link to /songs/{id}/", () => {
            renderComponent();
            const link = screen.getByText("Black Dog");
            expect(link.closest("a")).toHaveAttribute("href", "/songs/1/");

            const link2 = screen.getByText("Rock and Roll");
            expect(link2.closest("a")).toHaveAttribute("href", "/songs/2/");
        });

        it("should render 1-based index for each song", () => {
            renderComponent();
            const items = screen.getAllByTestId("playlist-song-item");

            expect(within(items[0]).getByText("1")).toBeInTheDocument();
            expect(within(items[1]).getByText("2")).toBeInTheDocument();
            expect(within(items[2]).getByText("3")).toBeInTheDocument();
        });

        it("should render index starting from 1 even when only one song", () => {
            renderComponent({ songs: [mockSongs[0]] });
            const items = screen.getAllByTestId("playlist-song-item");
            expect(items).toHaveLength(1);
            expect(within(items[0]).getByText("1")).toBeInTheDocument();
        });
    });

    describe("order", () => {
        it("should render songs in the order they were passed", () => {
            renderComponent();
            const items = screen.getAllByTestId("playlist-song-item");

            expect(within(items[0]).getByText("Black Dog")).toBeInTheDocument();
            expect(within(items[1]).getByText("Rock and Roll")).toBeInTheDocument();
            expect(
                within(items[2]).getByText("Stairway to Heaven")
            ).toBeInTheDocument();
        });
    });
});