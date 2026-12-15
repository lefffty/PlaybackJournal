import { beforeEach, describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import UserList from "./UserList";
import UserListFunction from "./Utils/UserListFunction";

jest.mock("./Utils/UserListFunction", () => ({
    __esModule: true,
    default: jest.fn(),
}));

jest.mock("../../Reviews/Review", () => (props) => (
    <div data-testid="review" data-review-id={props.review.id}>
        review
    </div>
));

describe("UserList component", () => {
    const mockAlbumItem = {
        album: {
            id: 1,
            name: "Led Zeppelin IV",
            cover: "/media/album_covers/lz4.jpg",
            publication_date: "1971-11-08",
            artists: [{ id: 1, username: "Led Zeppelin" }],
        },
        rating: 9,
    };

    const mockAlbumItem2 = {
        album: {
            id: 2,
            name: "Physical Graffiti",
            cover: "/media/album_covers/pg.jpg",
            publication_date: "1975-02-24",
            artists: [{ id: 1, username: "Led Zeppelin" }],
        },
        rating: 8,
    };

    const mockArtistItem = {
        artist: {
            id: 1,
            username: "Led Zeppelin",
            avatar: "/media/artist_avatars/lz.jpg",
        },
    };

    const mockPlaylistItem = {
        playlist: {
            id: 1,
            name: "My Playlist",
            cover: "/media/playlist_covers/p.jpg",
        },
    };

    const mockReviewItem = {
        id: 1,
        title: "Great album",
        text: "Review text",
        type: "positive",
    };

    const mockFetch = jest.fn();

    const renderComponent = ({
        listType = "favouriteAlbums",
        cardTitle = "Любимые альбомы",
    } = {}) => {
        return render(
            <MemoryRouter>
                <UserList listType={listType} cardTitle={cardTitle} />
            </MemoryRouter>
        );
    };

    beforeEach(() => {
        localStorage.clear();
        jest.clearAllMocks();
        UserListFunction.mockReturnValue(mockFetch);
        mockFetch.mockResolvedValue({ data: [mockAlbumItem] });
    });

    describe("loading state", () => {
        it("should render spinner while request is pending", () => {
            mockFetch.mockReturnValueOnce(new Promise(() => {}));
            renderComponent();
            expect(screen.getByTestId("user-list-spinner")).toBeInTheDocument();
        });

        it("should hide spinner after successful load", async () => {
            renderComponent();
            await screen.findByTestId("user-list");
            expect(
                screen.queryByTestId("user-list-spinner")
            ).not.toBeInTheDocument();
        });
    });

    describe("error handling", () => {
        it("should render error alert if fetch fails", async () => {
            mockFetch.mockRejectedValueOnce(new Error("Network error"));
            renderComponent();
            expect(await screen.findByTestId("user-list-error")).toBeInTheDocument();
        });

        it("should render error alert if listType is unknown", async () => {
            UserListFunction.mockReturnValueOnce(null);
            renderComponent({ listType: "unknownType", cardTitle: "Unknown" });
            expect(await screen.findByTestId("user-list-error")).toBeInTheDocument();
        });

        it("should not render list when error occurred", async () => {
            mockFetch.mockRejectedValueOnce(new Error("Network error"));
            renderComponent();
            await screen.findByTestId("user-list-error");
            expect(screen.queryByTestId("user-list")).not.toBeInTheDocument();
        });
    });

    describe("successful render", () => {
        it("should render list container", async () => {
            renderComponent();
            expect(await screen.findByTestId("user-list")).toBeInTheDocument();
        });

        it("should render card title from prop", async () => {
            renderComponent({ cardTitle: "Мои любимые альбомы" });
            expect(
                await screen.findByTestId("user-list-title")
            ).toHaveTextContent("Мои любимые альбомы");
        });

        it("should call UserListFunction with listType", async () => {
            renderComponent({ listType: "favouriteAlbums" });
            await screen.findByTestId("user-list");
            expect(UserListFunction).toHaveBeenCalledWith("favouriteAlbums");
        });

        it("should call returned fetch function once", async () => {
            renderComponent();
            await screen.findByTestId("user-list");
            expect(mockFetch).toHaveBeenCalledTimes(1);
        });

        it("should render one item per element in data", async () => {
            mockFetch.mockResolvedValueOnce({
                data: [mockAlbumItem, mockAlbumItem2],
            });
            renderComponent();
            expect(await screen.findAllByTestId("user-list-item")).toHaveLength(2);
        });
    });

    describe("list types rendering", () => {
        it("should render album items with album config", async () => {
            renderComponent({ listType: "favouriteAlbums" });
            const name = await screen.findByTestId("user-list-item-name");
            expect(name).toHaveTextContent("Led Zeppelin IV");
            expect(screen.getByTestId("user-list-item-artists")).toBeInTheDocument();
            expect(screen.getByTestId("user-list-item-year")).toHaveTextContent(
                "1971"
            );
        });

        it("should render artist items with artist config", async () => {
            mockFetch.mockResolvedValueOnce({ data: [mockArtistItem] });
            renderComponent({
                listType: "favouriteArtists",
                cardTitle: "Любимые исполнители",
            });
            const name = await screen.findByTestId("user-list-item-name");
            expect(name).toHaveTextContent("Led Zeppelin");
            expect(
                screen.queryByTestId("user-list-item-artists")
            ).not.toBeInTheDocument();
            expect(
                screen.queryByTestId("user-list-item-year")
            ).not.toBeInTheDocument();
        });

        it("should render playlist items with playlist config", async () => {
            mockFetch.mockResolvedValueOnce({ data: [mockPlaylistItem] });
            renderComponent({
                listType: "favouritePlaylists",
                cardTitle: "Любимые плейлисты",
            });
            const name = await screen.findByTestId("user-list-item-name");
            expect(name).toHaveTextContent("My Playlist");
        });

        it("should render artist image with 50% border radius", async () => {
            mockFetch.mockResolvedValueOnce({ data: [mockArtistItem] });
            renderComponent({ listType: "favouriteArtists" });
            const img = await screen.findByTestId("user-list-item-image");
            expect(img).toHaveStyle({ borderRadius: "50%" });
        });

        it("should render album image with 5% border radius", async () => {
            renderComponent({ listType: "favouriteAlbums" });
            const img = await screen.findByTestId("user-list-item-image");
            expect(img).toHaveStyle({ borderRadius: "5%" });
        });
    });

    describe("reviews mode", () => {
        it("should render Review components for reviews listType", async () => {
            mockFetch.mockResolvedValueOnce({ data: [mockReviewItem] });
            renderComponent({ listType: "reviews", cardTitle: "Рецензии" });
            expect(await screen.findByTestId("review")).toBeInTheDocument();
            expect(
                screen.queryByTestId("user-list-item")
            ).not.toBeInTheDocument();
        });

        it("should render multiple reviews", async () => {
            mockFetch.mockResolvedValueOnce({
                data: [mockReviewItem, { ...mockReviewItem, id: 2 }],
            });
            renderComponent({ listType: "reviews", cardTitle: "Рецензии" });
            expect(await screen.findAllByTestId("review")).toHaveLength(2);
        });

        it("should pass review prop to Review component", async () => {
            mockFetch.mockResolvedValueOnce({ data: [mockReviewItem] });
            renderComponent({ listType: "reviews" });
            const review = await screen.findByTestId("review");
            expect(review).toHaveAttribute("data-review-id", "1");
        });
    });
});