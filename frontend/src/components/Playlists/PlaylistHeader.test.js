import { beforeEach, describe, expect, it, jest } from "@jest/globals";
import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import PlaylistHeader from "./PlaylistHeader";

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
        onClick={() => props.onRatingChange(7)}
    >
        rating
    </button>
));

describe("PlaylistHeader component", () => {
    const mockPlaylist = {
        id: 1,
        name: "My Test Playlist",
        cover: "http://localhost:8000/media/playlist_covers/test.jpg",
        description: "Test playlist description",
        average_rating: 8.456,
        author: {
            id: 2,
            username: "test_user",
        },
    };

    const mockUserPlaylistData = {
        favourite: true,
        rating: 5,
    };

    const mockHandlers = {
        onFavouriteClick: jest.fn(),
        onRatingChange: jest.fn(),
        onDeleteClick: jest.fn(),
    };

    const defaultProps = {
        playlist: mockPlaylist,
        isAuthenticated: true,
        isOwner: false,
        canRate: true,
        userPlaylistData: mockUserPlaylistData,
        ...mockHandlers,
    };

    const renderComponent = (props = {}) => {
        return render(
            <MemoryRouter>
                <PlaylistHeader {...defaultProps} {...props} />
            </MemoryRouter>
        );
    };

    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe("content", () => {
        it("should render playlist header card", () => {
            renderComponent();
            expect(screen.getByTestId("playlist-header")).toBeInTheDocument();
        });

        it("should render playlist cover with correct src", () => {
            renderComponent();
            const cover = screen.getByTestId("playlist-cover");
            expect(cover).toBeInTheDocument();
            expect(cover).toHaveAttribute(
                "src",
                "http://localhost:8000/media/playlist_covers/test.jpg"
            );
        });

        it("should render playlist name", () => {
            renderComponent();
            expect(screen.getByTestId("playlist-name")).toHaveTextContent(
                "My Test Playlist"
            );
        });

        it("should render playlist author with @ prefix", () => {
            renderComponent();
            expect(screen.getByTestId("playlist-author")).toHaveTextContent(
                "@test_user"
            );
        });

        it("should render playlist description", () => {
            renderComponent();
            expect(screen.getByTestId("playlist-description")).toHaveTextContent(
                "Test playlist description"
            );
        });

        it("should format average rating with 2 decimal digits", () => {
            renderComponent();
            expect(
                screen.getByTestId("playlist-average-rating")
            ).toHaveTextContent("8.46 / 10.0");
        });

        it("should render '-' when average_rating is '-'", () => {
            renderComponent({
                playlist: { ...mockPlaylist, average_rating: "-" },
            });
            expect(
                screen.getByTestId("playlist-average-rating")
            ).toHaveTextContent("- / 10.0");
        });
    });

    describe("heart icon (authentication)", () => {
        it("should render HeartIcon when isAuthenticated is true", () => {
            renderComponent({ isAuthenticated: true });
            expect(screen.getByTestId("heart-icon")).toBeInTheDocument();
        });

        it("should not render HeartIcon when isAuthenticated is false", () => {
            renderComponent({ isAuthenticated: false });
            expect(screen.queryByTestId("heart-icon")).not.toBeInTheDocument();
        });

        it("should pass initialValue from userPlaylistData.favourite to HeartIcon", () => {
            renderComponent({
                userPlaylistData: { ...mockUserPlaylistData, favourite: true },
            });
            expect(screen.getByTestId("heart-icon")).toHaveAttribute(
                "data-initial-value",
                "true"
            );
        });

        it("should call onFavouriteClick when HeartIcon is clicked", () => {
            renderComponent();
            fireEvent.click(screen.getByTestId("heart-icon"));
            expect(mockHandlers.onFavouriteClick).toHaveBeenCalledTimes(1);
        });
    });

    describe("rating scale", () => {
        it("should render ScaleRating when canRate is true", () => {
            renderComponent({ canRate: true });
            expect(screen.getByTestId("scale-rating")).toBeInTheDocument();
        });

        it("should not render ScaleRating when canRate is false", () => {
            renderComponent({ canRate: false });
            expect(screen.queryByTestId("scale-rating")).not.toBeInTheDocument();
        });

        it("should pass initialValue from userPlaylistData.rating to ScaleRating", () => {
            renderComponent({
                userPlaylistData: { ...mockUserPlaylistData, rating: 5 },
            });
            expect(screen.getByTestId("scale-rating")).toHaveAttribute(
                "data-initial-value",
                "5"
            );
        });

        it("should call onRatingChange when ScaleRating changes", () => {
            renderComponent();
            fireEvent.click(screen.getByTestId("scale-rating"));
            expect(mockHandlers.onRatingChange).toHaveBeenCalledWith(7);
        });
    });

    describe("owner controls", () => {
        it("should render edit and delete controls when isOwner is true", () => {
            renderComponent({ isOwner: true });
            expect(screen.getByTestId("playlist-edit-btn")).toBeInTheDocument();
            expect(screen.getByTestId("playlist-delete-btn")).toBeInTheDocument();
        });

        it("should not render owner controls when isOwner is false", () => {
            renderComponent({ isOwner: false });
            expect(
                screen.queryByTestId("playlist-edit-btn")
            ).not.toBeInTheDocument();
            expect(
                screen.queryByTestId("playlist-delete-btn")
            ).not.toBeInTheDocument();
        });

        it("should link edit button to /playlists/{id}/edit/", () => {
            renderComponent({
                isOwner: true,
                playlist: { ...mockPlaylist, id: 42 },
            });
            expect(screen.getByTestId("playlist-edit-btn")).toHaveAttribute(
                "href",
                "/playlists/42/edit/"
            );
        });

        it("should call onDeleteClick when delete button is clicked", () => {
            renderComponent({ isOwner: true });
            fireEvent.click(screen.getByTestId("playlist-delete-btn"));
            expect(mockHandlers.onDeleteClick).toHaveBeenCalledTimes(1);
        });
    });
});
