import { beforeEach, describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";

import CreateEditPlaylist from "./CreatePlaylist";
import SongService from "../../services/SongService";
import PlaylistService from "../../services/PlaylistService";

jest.mock("../../services/SongService", () => ({
    __esModule: true,
    default: {
        fetchSongs: jest.fn(),
    },
}));

jest.mock("../../services/PlaylistService", () => ({
    __esModule: true,
    default: {
        fetchPlaylist: jest.fn(),
        createPlaylist: jest.fn(),
        updatePlaylist: jest.fn(),
    },
}));

describe("CreateEditPlaylist component", () => {
    const mockSongs = [
        { id: 1, name: "Black Dog" },
        { id: 2, name: "Rock and Roll" },
        { id: 3, name: "Stairway to Heaven" },
    ];

    const mockPlaylist = {
        id: 1,
        name: "My Playlist",
        description: "My description",
        cover: "http://localhost:8000/media/playlist_covers/old.jpg",
        songs: [
            { id: 1, name: "Black Dog" },
            { id: 2, name: "Rock and Roll" },
        ],
    };

    const renderComponent = ({ id, authenticated = true } = {}) => {
        if (authenticated) {
            localStorage.setItem("auth_token", "test-token");
        } else {
            localStorage.removeItem("auth_token");
        }
        const path = id ? `/playlists/${id}/edit/` : "/playlists/create/";
        return render(
            <MemoryRouter initialEntries={[path]}>
                <Routes>
                    <Route path="/playlists/create/" element={<CreateEditPlaylist />} />
                    <Route path="/playlists/:id/edit/" element={<CreateEditPlaylist />} />
                    <Route
                        path="/playlists/:id/"
                        element={<div data-testid="playlist-page">Playlist page</div>}
                    />
                </Routes>
            </MemoryRouter>
        );
    };

    beforeEach(() => {
        localStorage.clear();
        jest.resetAllMocks();

        SongService.fetchSongs.mockResolvedValue({ data: mockSongs });
        PlaylistService.fetchPlaylist.mockResolvedValue({ data: mockPlaylist });
        PlaylistService.createPlaylist.mockResolvedValue({ data: { id: 99 } });
        PlaylistService.updatePlaylist.mockResolvedValue({ data: {} });
    });

    describe("authorization", () => {
        it("should render warning if user is not authenticated", () => {
            renderComponent({ authenticated: false });
            expect(screen.getByTestId("playlist-form-unauthorized")).toBeInTheDocument();
            expect(screen.queryByTestId("playlist-form-card")).not.toBeInTheDocument();
        });

        it("should not call any service when not authenticated", () => {
            renderComponent({ authenticated: false });
            expect(SongService.fetchSongs).not.toHaveBeenCalled();
            expect(PlaylistService.fetchPlaylist).not.toHaveBeenCalled();
        });

        it("should render form if user is authenticated", () => {
            renderComponent();
            expect(screen.getByTestId("playlist-form-card")).toBeInTheDocument();
        });
    });

    describe("create mode", () => {
        it("should show create title", () => {
            renderComponent();
            expect(screen.getByText("Создать плейлист")).toBeInTheDocument();
        });

        it("should show 'Создать' submit button", () => {
            renderComponent();
            expect(screen.getByTestId("playlist-form-submit")).toHaveTextContent("Создать");
        });

        it("should not show spinner in create mode", () => {
            renderComponent();
            expect(screen.queryByTestId("playlist-form-spinner")).not.toBeInTheDocument();
        });

        it("should fetch songs on mount", async () => {
            renderComponent();
            await waitFor(() => expect(SongService.fetchSongs).toHaveBeenCalledTimes(1));
        });

        it("should not fetch playlist in create mode", async () => {
            renderComponent();
            await waitFor(() => expect(SongService.fetchSongs).toHaveBeenCalled());
            expect(PlaylistService.fetchPlaylist).not.toHaveBeenCalled();
        });

        it("should submit create with correct payload", async () => {
            renderComponent();
            fireEvent.change(screen.getByTestId("playlist-form-name"), {
                target: { value: "New Playlist" },
            });
            fireEvent.change(screen.getByTestId("playlist-form-description"), {
                target: { value: "New Description" },
            });
            fireEvent.click(screen.getByTestId("playlist-form-submit"));

            await waitFor(() => {
                expect(PlaylistService.createPlaylist).toHaveBeenCalledWith({
                    name: "New Playlist",
                    description: "New Description",
                    songs: [],
                });
            });
            expect(await screen.findByTestId("playlist-page")).toBeInTheDocument();
        });

        it("should navigate to created playlist page after create", async () => {
            renderComponent();
            fireEvent.change(screen.getByTestId("playlist-form-name"), {
                target: { value: "New Playlist" },
            });
            fireEvent.click(screen.getByTestId("playlist-form-submit"));
            const page = await screen.findByTestId("playlist-page");
            expect(page).toBeInTheDocument();
            // после createPlaylist возвращает id=99 → должны перейти на /playlists/99/
        });

        it("should not submit if name is empty", async () => {
            renderComponent();
            fireEvent.click(screen.getByTestId("playlist-form-submit"));
            expect(await screen.findByTestId("playlist-form-error")).toBeInTheDocument();
            expect(PlaylistService.createPlaylist).not.toHaveBeenCalled();
        });

        it("should not submit if name is whitespace", async () => {
            renderComponent();
            fireEvent.change(screen.getByTestId("playlist-form-name"), {
                target: { value: "   " },
            });
            fireEvent.click(screen.getByTestId("playlist-form-submit"));
            expect(await screen.findByTestId("playlist-form-error")).toBeInTheDocument();
            expect(PlaylistService.createPlaylist).not.toHaveBeenCalled();
        });

        it("should show error if createPlaylist fails", async () => {
            PlaylistService.createPlaylist.mockRejectedValueOnce(
                new Error("Create failed")
            );
            renderComponent();
            fireEvent.change(screen.getByTestId("playlist-form-name"), {
                target: { value: "Test" },
            });
            fireEvent.click(screen.getByTestId("playlist-form-submit"));
            expect(await screen.findByTestId("playlist-form-error")).toBeInTheDocument();
        });

        it("should show error if fetchSongs fails", async () => {
            SongService.fetchSongs.mockRejectedValueOnce(new Error("Songs error"));
            renderComponent();
            expect(await screen.findByTestId("playlist-form-error")).toBeInTheDocument();
        });
    });

    describe("edit mode", () => {
        it("should show edit title", async () => {
            renderComponent({ id: "1" });
            expect(await screen.findByText("Редактировать плейлист")).toBeInTheDocument();
        });

        it("should show 'Сохранить' submit button", async () => {
            renderComponent({ id: "1" });
            expect(await screen.findByTestId("playlist-form-submit")).toHaveTextContent(
                "Сохранить"
            );
        });

        it("should show spinner while playlist is loading", () => {
            PlaylistService.fetchPlaylist.mockReturnValueOnce(new Promise(() => {}));
            renderComponent({ id: "1" });
            expect(screen.getByTestId("playlist-form-spinner")).toBeInTheDocument();
            expect(screen.queryByTestId("playlist-form-card")).not.toBeInTheDocument();
        });

        it("should call fetchPlaylist with id", async () => {
            renderComponent({ id: "42" });
            await waitFor(() => {
                expect(PlaylistService.fetchPlaylist).toHaveBeenCalledWith("42");
            });
        });

        it("should pre-fill form with playlist data", async () => {
            renderComponent({ id: "1" });
            await waitFor(() => {
                expect(screen.getByTestId("playlist-form-name")).toHaveValue(
                    "My Playlist"
                );
            });
            expect(screen.getByTestId("playlist-form-description")).toHaveValue(
                "My description"
            );
        });

        it("should render playlist songs as selected", async () => {
            renderComponent({ id: "1" });
            expect(await screen.findByTestId("selected-song-item-1")).toBeInTheDocument();
            expect(screen.getByTestId("selected-song-item-2")).toBeInTheDocument();
            expect(screen.queryByTestId("selected-song-item-3")).not.toBeInTheDocument();
        });

        it("should submit update with correct payload", async () => {
            renderComponent({ id: "1" });
            await waitFor(() =>
                expect(screen.getByTestId("playlist-form-name")).toHaveValue(
                    "My Playlist"
                )
            );

            fireEvent.click(screen.getByTestId("playlist-form-submit"));

            await waitFor(() => {
                expect(PlaylistService.updatePlaylist).toHaveBeenCalledWith("1", {
                    name: "My Playlist",
                    description: "My description",
                    songs: [{ id: 1 }, { id: 2 }],
                });
            });
            expect(await screen.findByTestId("playlist-page")).toBeInTheDocument();
        });

        it("should not include old cover if no new one is uploaded", async () => {
            renderComponent({ id: "1" });
            await waitFor(() =>
                expect(screen.getByTestId("playlist-form-name")).toHaveValue(
                    "My Playlist"
                )
            );
            fireEvent.click(screen.getByTestId("playlist-form-submit"));

            await waitFor(() => {
                const payload = PlaylistService.updatePlaylist.mock.calls[0][1];
                expect(payload.cover).toBeUndefined();
            });
        });

        it("should show error if fetchPlaylist fails", async () => {
            PlaylistService.fetchPlaylist.mockRejectedValueOnce(
                new Error("Not found")
            );
            renderComponent({ id: "999" });
            expect(await screen.findByTestId("playlist-form-error")).toBeInTheDocument();
        });

        it("should show error if updatePlaylist fails", async () => {
            PlaylistService.updatePlaylist.mockRejectedValueOnce(
                new Error("Update failed")
            );
            renderComponent({ id: "1" });
            await waitFor(() =>
                expect(screen.getByTestId("playlist-form-name")).toHaveValue(
                    "My Playlist"
                )
            );
            fireEvent.click(screen.getByTestId("playlist-form-submit"));
            expect(await screen.findByTestId("playlist-form-error")).toBeInTheDocument();
        });
    });

    describe("song selection", () => {
        it("should add song from dropdown to form data", async () => {
            renderComponent();
            await waitFor(() => expect(SongService.fetchSongs).toHaveBeenCalled());

            fireEvent.change(screen.getByTestId("song-search-input"), {
                target: { value: "Stairway" },
            });
            fireEvent.click(await screen.findByTestId("song-search-item-3"));

            expect(await screen.findByTestId("selected-song-item-3")).toBeInTheDocument();
        });

        it("should include added song in submit payload", async () => {
            renderComponent();
            await waitFor(() => expect(SongService.fetchSongs).toHaveBeenCalled());

            fireEvent.change(screen.getByTestId("playlist-form-name"), {
                target: { value: "Test" },
            });
            fireEvent.change(screen.getByTestId("song-search-input"), {
                target: { value: "Black" },
            });
            fireEvent.click(await screen.findByTestId("song-search-item-1"));
            fireEvent.click(screen.getByTestId("playlist-form-submit"));

            await waitFor(() => {
                expect(PlaylistService.createPlaylist).toHaveBeenCalledWith({
                    name: "Test",
                    description: "",
                    songs: [{ id: 1 }],
                });
            });
        });

        it("should remove song when X clicked", async () => {
            renderComponent({ id: "1" });
            await screen.findByTestId("selected-song-item-1");
            fireEvent.click(screen.getByTestId("selected-song-remove-1"));
            await waitFor(() => {
                expect(screen.queryByTestId("selected-song-item-1")).not.toBeInTheDocument();
            });
            expect(screen.getByTestId("selected-song-item-2")).toBeInTheDocument();
        });

        it("should not include removed song in submit payload", async () => {
            renderComponent({ id: "1" });
            await screen.findByTestId("selected-song-item-1");
            fireEvent.click(screen.getByTestId("selected-song-remove-1"));
            fireEvent.click(screen.getByTestId("playlist-form-submit"));

            await waitFor(() => {
                expect(PlaylistService.updatePlaylist).toHaveBeenCalledWith("1", {
                    name: "My Playlist",
                    description: "My description",
                    songs: [{ id: 2 }],
                });
            });
        });
    });

    describe("cover upload", () => {
        let originalFileReader;

        beforeAll(() => {
            originalFileReader = global.FileReader;
            global.FileReader = class MockFileReader {
                readAsDataURL() {
                    this.result = "data:image/png;base64,FAKE";
                    if (this.onload) this.onload();
                }
            };
        });

        afterAll(() => {
            global.FileReader = originalFileReader;
        });

        it("should include cover in payload after upload", async () => {
            renderComponent();
            await waitFor(() => expect(SongService.fetchSongs).toHaveBeenCalled());

            const file = new File(["fake"], "cover.png", { type: "image/png" });
            fireEvent.change(screen.getByTestId("playlist-form-cover"), {
                target: { files: [file] },
            });

            fireEvent.change(screen.getByTestId("playlist-form-name"), {
                target: { value: "With Cover" },
            });
            fireEvent.click(screen.getByTestId("playlist-form-submit"));

            await waitFor(() => {
                expect(PlaylistService.createPlaylist).toHaveBeenCalledWith({
                    name: "With Cover",
                    description: "",
                    songs: [],
                    cover: "data:image/png;base64,FAKE",
                });
            });
        });

        it("should ignore change event with no files", async () => {
            renderComponent();
            await waitFor(() => expect(SongService.fetchSongs).toHaveBeenCalled());

            fireEvent.change(screen.getByTestId("playlist-form-cover"), {
                target: { files: [] },
            });

            fireEvent.change(screen.getByTestId("playlist-form-name"), {
                target: { value: "No Cover" },
            });
            fireEvent.click(screen.getByTestId("playlist-form-submit"));

            await waitFor(() => {
                const payload = PlaylistService.createPlaylist.mock.calls[0][0];
                expect(payload.cover).toBeUndefined();
            });
        });
    });
});