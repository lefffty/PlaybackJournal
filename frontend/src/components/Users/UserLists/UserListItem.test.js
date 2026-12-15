import { describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import UserListItem from "./UserListItem";

describe("UserListItem component", () => {
    const ALBUM_CONFIG = {
        itemKey: "album",
        nameKey: "name",
        imageKey: "cover",
        alignText: "left",
        imageBorderRadius: "5%",
        showYear: true,
        showArtists: true,
    };

    const ARTIST_CONFIG = {
        itemKey: "artist",
        nameKey: "username",
        imageKey: "avatar",
        alignText: "center",
        imageBorderRadius: "50%",
        showYear: false,
        showArtists: false,
    };

    const PLAYLIST_CONFIG = {
        itemKey: "playlist",
        nameKey: "name",
        imageKey: "cover",
        alignText: "left",
        imageBorderRadius: "5%",
        showYear: false,
        showArtists: false,
    };

    const mockAlbumEntity = {
        id: 1,
        name: "Led Zeppelin IV",
        cover: "/media/album_covers/lz4.jpg",
        publication_date: "1971-11-08",
        artists: [
            { id: 1, username: "Led Zeppelin" },
            { id: 2, username: "Robert Plant" },
        ],
    };

    const mockAlbumItem = {
        album: mockAlbumEntity,
        rating: 9,
    };

    const mockArtistEntity = {
        id: 1,
        username: "Led Zeppelin",
        avatar: "/media/artist_avatars/lz.jpg",
    };

    const mockArtistItem = {
        artist: mockArtistEntity,
    };

    const mockPlaylistEntity = {
        id: 1,
        name: "My Playlist",
        cover: "/media/playlist_covers/p.jpg",
    };

    const mockPlaylistItem = {
        playlist: mockPlaylistEntity,
    };

    const renderComponent = (props = {}) =>
        render(
            <MemoryRouter>
                <UserListItem
                    item={mockAlbumItem}
                    entity={mockAlbumEntity}
                    config={ALBUM_CONFIG}
                    {...props}
                />
            </MemoryRouter>
        );

    describe("albums config", () => {
        it("should render image with MEDIA_BASE_URL prefix", () => {
            renderComponent();
            expect(screen.getByTestId("user-list-item-image")).toHaveAttribute(
                "src",
                "http://localhost:8000/media/album_covers/lz4.jpg"
            );
        });

        it("should render album name via nameKey", () => {
            renderComponent();
            expect(screen.getByTestId("user-list-item-name")).toHaveTextContent(
                "Led Zeppelin IV"
            );
        });

        it("should render rating badge when item has rating", () => {
            renderComponent();
            expect(screen.getByTestId("user-list-item-rating")).toHaveTextContent(
                "9"
            );
        });

        it("should not render rating badge when item has no rating", () => {
            renderComponent({ item: { album: mockAlbumEntity } });
            expect(
                screen.queryByTestId("user-list-item-rating")
            ).not.toBeInTheDocument();
        });

        it("should render artists list when showArtists is true", () => {
            renderComponent();
            expect(screen.getByTestId("user-list-item-artists")).toBeInTheDocument();
            expect(screen.getByText("Led Zeppelin")).toBeInTheDocument();
            expect(screen.getByText("Robert Plant")).toBeInTheDocument();
        });

        it("should link each artist to /artists/{id}/", () => {
            renderComponent();
            expect(
                screen.getByRole("link", { name: "Led Zeppelin" })
            ).toHaveAttribute("href", "/artists/1/");
            expect(
                screen.getByRole("link", { name: "Robert Plant" })
            ).toHaveAttribute("href", "/artists/2/");
        });

        it("should separate multiple artists with comma", () => {
            renderComponent();
            expect(
                screen.getByTestId("user-list-item-artists")
            ).toHaveTextContent("Led Zeppelin, Robert Plant");
        });

        it("should render publication year", () => {
            renderComponent();
            expect(screen.getByTestId("user-list-item-year")).toHaveTextContent(
                "1971"
            );
        });

        it("should link album image to /albums/{id}/", () => {
            renderComponent();
            const link = screen.getByTestId("user-list-item-image").closest("a");
            expect(link).toHaveAttribute("href", "/albums/1/");
        });

        it("should link album name to /albums/{id}/", () => {
            renderComponent();
            const nameLink = screen
                .getByTestId("user-list-item-name")
                .closest("a");
            expect(nameLink).toHaveAttribute("href", "/albums/1/");
        });
    });

    describe("artists config", () => {
        const renderArtist = () =>
            renderComponent({
                item: mockArtistItem,
                entity: mockArtistEntity,
                config: ARTIST_CONFIG,
            });

        it("should render avatar via imageKey", () => {
            renderArtist();
            expect(screen.getByTestId("user-list-item-image")).toHaveAttribute(
                "src",
                "http://localhost:8000/media/artist_avatars/lz.jpg"
            );
        });

        it("should render username via nameKey", () => {
            renderArtist();
            expect(screen.getByTestId("user-list-item-name")).toHaveTextContent(
                "Led Zeppelin"
            );
        });

        it("should not render artists list", () => {
            renderArtist();
            expect(
                screen.queryByTestId("user-list-item-artists")
            ).not.toBeInTheDocument();
        });

        it("should not render publication year", () => {
            renderArtist();
            expect(
                screen.queryByTestId("user-list-item-year")
            ).not.toBeInTheDocument();
        });

        it("should link to /artists/{id}/", () => {
            renderArtist();
            const link = screen.getByTestId("user-list-item-image").closest("a");
            expect(link).toHaveAttribute("href", "/artists/1/");
        });

        it("should not render rating badge (artist has no rating)", () => {
            renderArtist();
            expect(
                screen.queryByTestId("user-list-item-rating")
            ).not.toBeInTheDocument();
        });
    });

    describe("playlists config", () => {
        const renderPlaylist = () =>
            renderComponent({
                item: mockPlaylistItem,
                entity: mockPlaylistEntity,
                config: PLAYLIST_CONFIG,
            });

        it("should render playlist name", () => {
            renderPlaylist();
            expect(screen.getByTestId("user-list-item-name")).toHaveTextContent(
                "My Playlist"
            );
        });

        it("should link to /playlists/{id}/", () => {
            renderPlaylist();
            const link = screen.getByTestId("user-list-item-image").closest("a");
            expect(link).toHaveAttribute("href", "/playlists/1/");
        });

        it("should not render artists list for playlist", () => {
            renderPlaylist();
            expect(
                screen.queryByTestId("user-list-item-artists")
            ).not.toBeInTheDocument();
        });

        it("should not render year for playlist", () => {
            renderPlaylist();
            expect(
                screen.queryByTestId("user-list-item-year")
            ).not.toBeInTheDocument();
        });
    });

    describe("rating badge rendering", () => {
        it("should render rating 0 (falsy but in item)", () => {
            renderComponent({
                item: { album: mockAlbumEntity, rating: 0 },
            });
            expect(screen.getByTestId("user-list-item-rating")).toHaveTextContent(
                "0"
            );
        });

        it("should render rating 10", () => {
            renderComponent({
                item: { album: mockAlbumEntity, rating: 10 },
            });
            expect(screen.getByTestId("user-list-item-rating")).toHaveTextContent(
                "10"
            );
        });
    });
});