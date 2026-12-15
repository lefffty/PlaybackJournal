import { beforeEach, describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";

import Playlist from "./Playlist";
import PlaylistService from "../../services/PlaylistService";
import UserService from "../../services/UserService";

jest.mock("../../services/PlaylistService", () => ({
    __esModule: true,
    default: {
        fetchPlaylist: jest.fn(),
        userPlaylist: jest.fn(),
        favouritePlaylist: jest.fn(),
        ratePlaylist: jest.fn(),
        deletePlaylist: jest.fn(),
    },
}));

jest.mock("../../services/UserService", () => ({
    __esModule: true,
    default: {
        profile: jest.fn(),
    },
}));

jest.mock("../Common/HeartIcon/HeartIcon", () => (props) => (
    <button
        data-testid="heart-icon"
        data-initial-value={String(props.initialValue)}
        onClick={props.onClick}
    >
        heart
    </button>
));

jest.mock("../Common/ScaleRating/ScaleRating", () => (props) => (
    <button
        data-testid="scale-rating"
        data-initial-value={String(props.initialValue)}
        onClick={() => props.onRatingChange(10)}
    >
        rating
    </button>
));

describe("Playlist component", () => {
    const mockPlaylist = {
        id: 1,
        name: "My Test Playlist",
        description: "Test description",
        average_rating: 8.5,
        author: { id: 2, username: "test_user" },
        songs: [
            { id: 1, name: "Song 1", duration: "00:03:00" },
            { id: 2, name: "Song 2", duration: "00:04:00" },
        ],
    };

    const mockUserPlaylistData = { rating: 5, favourite: true };

    const renderComponent = ({ id = "1" } = {}) =>
        render(
            <MemoryRouter initialEntries={[`/playlists/${id}/`]}>
                <Routes>
                    <Route path="/playlists/:id/" element={<Playlist />} />
                    <Route
                        path="/playlists/"
                        element={
                            <div data-testid="playlists-list-placeholder">
                                Playlists list
                            </div>
                        }
                    />
                </Routes>
            </MemoryRouter>
        );

    beforeEach(() => {
        localStorage.clear();
        jest.resetAllMocks();

        PlaylistService.fetchPlaylist.mockResolvedValue({ data: mockPlaylist });
        PlaylistService.userPlaylist.mockResolvedValue({ data: mockUserPlaylistData });
        PlaylistService.favouritePlaylist.mockResolvedValue({});
        PlaylistService.ratePlaylist.mockResolvedValue({});
        PlaylistService.deletePlaylist.mockResolvedValue({});
        UserService.profile.mockResolvedValue({ data: { id: 2 } });
    });

    describe("loading and error states", () => {
        it("should render spinner while fetchPlaylist is pending", () => {
            PlaylistService.fetchPlaylist.mockReturnValueOnce(new Promise(() => {}));
            renderComponent();
            expect(screen.getByTestId("playlist-spinner")).toBeInTheDocument();
        });

        it("should render error alert if fetchPlaylist fails", async () => {
            PlaylistService.fetchPlaylist.mockRejectedValueOnce(
                new Error("Network error")
            );
            renderComponent();
            expect(await screen.findByTestId("playlist-error")).toBeInTheDocument();
            expect(screen.queryByTestId("playlist-header")).not.toBeInTheDocument();
            expect(
                screen.queryByTestId("playlist-songs-list")
            ).not.toBeInTheDocument();
        });

        it("should render error alert if userPlaylist fails", async () => {
            localStorage.setItem("auth_token", "token");
            PlaylistService.userPlaylist.mockRejectedValueOnce(
                new Error("User playlist error")
            );
            renderComponent();
            expect(await screen.findByTestId("playlist-error")).toBeInTheDocument();
        });

        it("should render error alert if profile fails", async () => {
            localStorage.setItem("auth_token", "token");
            UserService.profile.mockRejectedValueOnce(new Error("Profile error"));
            renderComponent();
            expect(await screen.findByTestId("playlist-error")).toBeInTheDocument();
        });
    });

    describe("successful rendering", () => {
        it("should render PlaylistHeader and PlaylistSongsList", async () => {
            renderComponent();
            expect(await screen.findByTestId("playlist-header")).toBeInTheDocument();
            expect(screen.getByTestId("playlist-songs-list")).toBeInTheDocument();
        });

        it("should not render spinner or error after successful load", async () => {
            renderComponent();
            await screen.findByTestId("playlist-header");
            expect(screen.queryByTestId("playlist-spinner")).not.toBeInTheDocument();
            expect(screen.queryByTestId("playlist-error")).not.toBeInTheDocument();
        });

        it("should render all songs from the playlist", async () => {
            renderComponent();
            await screen.findByTestId("playlist-songs-list");
            expect(screen.getAllByTestId("playlist-song-item")).toHaveLength(2);
        });

        it("should call fetchPlaylist with id from route", async () => {
            renderComponent({ id: "42" });
            await screen.findByTestId("playlist-header");
            expect(PlaylistService.fetchPlaylist).toHaveBeenCalledWith("42");
        });
    });

    describe("authentication flow", () => {
        it("should not call userPlaylist and profile when not authenticated", async () => {
            renderComponent();
            await screen.findByTestId("playlist-header");
            expect(PlaylistService.userPlaylist).not.toHaveBeenCalled();
            expect(UserService.profile).not.toHaveBeenCalled();
        });

        it("should call userPlaylist and profile when authenticated", async () => {
            localStorage.setItem("auth_token", "token");
            renderComponent();
            await screen.findByTestId("playlist-header");
            expect(PlaylistService.userPlaylist).toHaveBeenCalledWith("1");
            expect(UserService.profile).toHaveBeenCalled();
        });
    });

    describe("isOwner logic", () => {
        it("should render edit/delete buttons when userId matches author id", async () => {
            localStorage.setItem("auth_token", "token");
            renderComponent();
            expect(await screen.findByTestId("playlist-edit-btn")).toBeInTheDocument();
            expect(screen.getByTestId("playlist-delete-btn")).toBeInTheDocument();
        });

        it("should not render edit/delete buttons when userId does not match author", async () => {
            localStorage.setItem("auth_token", "token");
            UserService.profile.mockResolvedValueOnce({ data: { id: 999 } });
            renderComponent();
            await screen.findByTestId("playlist-header");
            await waitFor(() => {
                expect(UserService.profile).toHaveBeenCalled();
            });
            expect(screen.queryByTestId("playlist-edit-btn")).not.toBeInTheDocument();
            expect(screen.queryByTestId("playlist-delete-btn")).not.toBeInTheDocument();
        });

        it("should not render edit/delete buttons when not authenticated", async () => {
            renderComponent();
            await screen.findByTestId("playlist-header");
            expect(screen.queryByTestId("playlist-edit-btn")).not.toBeInTheDocument();
            expect(screen.queryByTestId("playlist-delete-btn")).not.toBeInTheDocument();
        });
    });

    describe("canRate logic", () => {
        it("should render ScaleRating when authenticated and not owner", async () => {
            localStorage.setItem("auth_token", "token");
            UserService.profile.mockResolvedValueOnce({ data: { id: 999 } });
            renderComponent();
            expect(await screen.findByTestId("scale-rating")).toBeInTheDocument();
        });

        it("should not render ScaleRating when user is owner", async () => {
            localStorage.setItem("auth_token", "token");
            renderComponent();
            await screen.findByTestId("playlist-edit-btn");
            expect(screen.queryByTestId("scale-rating")).not.toBeInTheDocument();
        });

        it("should not render ScaleRating when not authenticated", async () => {
            renderComponent();
            await screen.findByTestId("playlist-header");
            expect(screen.queryByTestId("scale-rating")).not.toBeInTheDocument();
        });
    });

    describe("heart icon", () => {
        it("should render HeartIcon when authenticated", async () => {
            localStorage.setItem("auth_token", "token");
            renderComponent();
            expect(await screen.findByTestId("heart-icon")).toBeInTheDocument();
        });

        it("should not render HeartIcon when not authenticated", async () => {
            renderComponent();
            await screen.findByTestId("playlist-header");
            expect(screen.queryByTestId("heart-icon")).not.toBeInTheDocument();
        });

        it("should pass favourite from userPlaylistData to HeartIcon", async () => {
            localStorage.setItem("auth_token", "token");
            PlaylistService.userPlaylist.mockResolvedValueOnce({
                data: { rating: 5, favourite: true },
            });
            renderComponent();
            await screen.findByTestId("heart-icon");
            await waitFor(() => {
                expect(screen.getByTestId("heart-icon")).toHaveAttribute(
                    "data-initial-value",
                    "true"
                );
            });
        });

        it("should call favouritePlaylist when HeartIcon is clicked", async () => {
            localStorage.setItem("auth_token", "token");
            renderComponent();
            fireEvent.click(await screen.findByTestId("heart-icon"));
            expect(PlaylistService.favouritePlaylist).toHaveBeenCalledWith("1");
        });

        it("should show error alert when favouritePlaylist fails", async () => {
            localStorage.setItem("auth_token", "token");
            PlaylistService.favouritePlaylist.mockRejectedValueOnce(
                new Error("Favourite failed")
            );
            renderComponent();
            fireEvent.click(await screen.findByTestId("heart-icon"));
            expect(await screen.findByTestId("playlist-error")).toBeInTheDocument();
        });
    });

    describe("rating", () => {
        it("should pass rating from userPlaylistData to ScaleRating", async () => {
            localStorage.setItem("auth_token", "token");
            UserService.profile.mockResolvedValueOnce({ data: { id: 999 } });
            PlaylistService.userPlaylist.mockResolvedValueOnce({
                data: { rating: 7, favourite: false },
            });
            renderComponent();
            await screen.findByTestId("scale-rating");
            await waitFor(() => {
                expect(screen.getByTestId("scale-rating")).toHaveAttribute(
                    "data-initial-value",
                    "7"
                );
            });
        });

        it("should call ratePlaylist with correct args when rating changed", async () => {
            localStorage.setItem("auth_token", "token");
            UserService.profile.mockResolvedValueOnce({ data: { id: 999 } });
            renderComponent();
            fireEvent.click(await screen.findByTestId("scale-rating"));
            expect(PlaylistService.ratePlaylist).toHaveBeenCalledWith("1", {
                rating: 10,
            });
        });

        it("should show error alert when ratePlaylist fails", async () => {
            localStorage.setItem("auth_token", "token");
            UserService.profile.mockResolvedValueOnce({ data: { id: 999 } });
            PlaylistService.ratePlaylist.mockRejectedValueOnce(
                new Error("Rate failed")
            );
            renderComponent();
            fireEvent.click(await screen.findByTestId("scale-rating"));
            expect(await screen.findByTestId("playlist-error")).toBeInTheDocument();
        });
    });

    describe("delete flow", () => {
        it("should not render modal before clicking delete", async () => {
            localStorage.setItem("auth_token", "token");
            renderComponent();
            await screen.findByTestId("playlist-delete-btn");
            expect(screen.queryByText("Подтверждение")).not.toBeInTheDocument();
        });

        it("should open modal when delete button is clicked", async () => {
            localStorage.setItem("auth_token", "token");
            renderComponent();
            fireEvent.click(await screen.findByTestId("playlist-delete-btn"));
            expect(await screen.findByText("Подтверждение")).toBeInTheDocument();
        });

        it("should close modal when cancel button is clicked", async () => {
            localStorage.setItem("auth_token", "token");
            renderComponent();
            fireEvent.click(await screen.findByTestId("playlist-delete-btn"));
            await screen.findByText("Подтверждение");
            fireEvent.click(screen.getByTestId("delete-playlist-cancel-btn"));
            await waitFor(() => {
                expect(screen.queryByText("Подтверждение")).not.toBeInTheDocument();
            });
        });

        it("should call deletePlaylist and navigate to /playlists/ on confirm", async () => {
            localStorage.setItem("auth_token", "token");
            renderComponent();
            fireEvent.click(await screen.findByTestId("playlist-delete-btn"));
            await screen.findByText("Подтверждение");
            fireEvent.click(screen.getByTestId("delete-playlist-confirm-btn"));

            await waitFor(() => {
                expect(PlaylistService.deletePlaylist).toHaveBeenCalledWith("1");
            });
            expect(
                await screen.findByTestId("playlists-list-placeholder")
            ).toBeInTheDocument();
        });

        it("should show error alert if deletePlaylist fails", async () => {
            localStorage.setItem("auth_token", "token");
            PlaylistService.deletePlaylist.mockRejectedValueOnce(
                new Error("Delete failed")
            );
            renderComponent();
            fireEvent.click(await screen.findByTestId("playlist-delete-btn"));
            await screen.findByText("Подтверждение");
            fireEvent.click(screen.getByTestId("delete-playlist-confirm-btn"));
            expect(await screen.findByTestId("playlist-error")).toBeInTheDocument();
        });
    });
});