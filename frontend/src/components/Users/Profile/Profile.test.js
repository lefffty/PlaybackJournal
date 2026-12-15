import { beforeEach, describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import Profile from "./Profile";
import UserService from "../../../services/UserService";

jest.mock("../../../services/UserService", () => ({
    __esModule: true,
    default: {
        profile: jest.fn(),
    },
}));

jest.mock("./ProfileLinksGroup", () => (props) => (
    <div
        data-testid="profile-links-group"
        data-group-header={props.groupHeader}
        data-cards-texts={props.cardsTexts.join(",")}
        data-links={props.links.join(",")}
        data-mds={props.mds.join(",")}
    >
        {props.groupHeader}
    </div>
));

describe("Profile component", () => {
    const mockProfile = {
        id: 1,
        username: "test_user",
        first_name: "John",
        last_name: "Doe",
        email: "test@example.com",
        avatar: "/media/user_avatars/test.jpg",
        registration_date: "2023-10-15T00:00:00Z",
    };

    const renderComponent = ({ authenticated = true } = {}) => {
        if (authenticated) {
            localStorage.setItem("auth_token", "test-token");
        } else {
            localStorage.removeItem("auth_token");
        }
        return render(
            <MemoryRouter>
                <Profile />
            </MemoryRouter>
        );
    };

    beforeEach(() => {
        localStorage.clear();
        jest.resetAllMocks();
        UserService.profile.mockResolvedValue({ data: mockProfile });
    });

    describe("authorization", () => {
        it("should render warning alert when not authenticated", () => {
            renderComponent({ authenticated: false });
            expect(screen.getByTestId("profile-unauthorized")).toBeInTheDocument();
        });

        it("should render login link in warning alert", () => {
            renderComponent({ authenticated: false });
            const link = screen.getByRole("link", { name: "login" });
            expect(link).toHaveAttribute("href", "/login/");
        });

        it("should not call UserService.profile when not authenticated", () => {
            renderComponent({ authenticated: false });
            expect(UserService.profile).not.toHaveBeenCalled();
        });

        it("should not render profile card when not authenticated", () => {
            renderComponent({ authenticated: false });
            expect(screen.queryByTestId("profile-card")).not.toBeInTheDocument();
        });
    });

    describe("loading state", () => {
        it("should render spinner while profile is loading", () => {
            UserService.profile.mockReturnValueOnce(new Promise(() => {}));
            renderComponent();
            expect(screen.getByTestId("profile-spinner")).toBeInTheDocument();
        });

        it("should hide spinner after load", async () => {
            renderComponent();
            await screen.findByTestId("profile-card");
            expect(screen.queryByTestId("profile-spinner")).not.toBeInTheDocument();
        });
    });

    describe("error handling", () => {
        it("should render error alert if profile fetch fails", async () => {
            UserService.profile.mockRejectedValueOnce(new Error("Network error"));
            renderComponent();
            expect(await screen.findByTestId("profile-error")).toBeInTheDocument();
        });

        it("should not render profile card on error", async () => {
            UserService.profile.mockRejectedValueOnce(new Error("Network error"));
            renderComponent();
            await screen.findByTestId("profile-error");
            expect(screen.queryByTestId("profile-card")).not.toBeInTheDocument();
        });
    });

    describe("successful render", () => {
        it("should render profile card", async () => {
            renderComponent();
            expect(await screen.findByTestId("profile-card")).toBeInTheDocument();
        });

        it("should call UserService.profile with token", async () => {
            renderComponent();
            await screen.findByTestId("profile-card");
            expect(UserService.profile).toHaveBeenCalledWith("test-token");
        });

        it("should render full name", async () => {
            renderComponent();
            const fullName = await screen.findByTestId("profile-full-name");
            expect(fullName).toHaveTextContent("John Doe");
        });

        it("should render username", async () => {
            renderComponent();
            const username = await screen.findByTestId("profile-username");
            expect(username).toHaveTextContent("test_user");
        });

        it("should render email", async () => {
            renderComponent();
            const email = await screen.findByTestId("profile-email");
            expect(email).toHaveTextContent("test@example.com");
        });

        it("should render registration date", async () => {
            renderComponent();
            const date = await screen.findByTestId("profile-registration-date");
            expect(date).toHaveTextContent(/15th October 2023/);
        });

        it("should render avatar with correct src", async () => {
            renderComponent();
            const avatar = await screen.findByTestId("profile-avatar");
            expect(avatar).toHaveAttribute(
                "src",
                "http://localhost:8000/media/user_avatars/test.jpg"
            );
        });
    });

    describe("navigation buttons", () => {
        it("should render 'Change password' button", async () => {
            renderComponent();
            const btn = await screen.findByTestId("profile-change-password-btn");
            expect(btn).toHaveTextContent("Change password");
        });

        it("should link 'Change password' to /profile/password/", async () => {
            renderComponent();
            const btn = await screen.findByTestId("profile-change-password-btn");
            expect(btn.closest("a")).toHaveAttribute("href", "/profile/password/");
        });

        it("should render 'Change avatar' button", async () => {
            renderComponent();
            const btn = await screen.findByTestId("profile-change-avatar-btn");
            expect(btn).toHaveTextContent("Change avatar");
        });

        it("should link 'Change avatar' to /profile/avatar/", async () => {
            renderComponent();
            const btn = await screen.findByTestId("profile-change-avatar-btn");
            expect(btn.closest("a")).toHaveAttribute("href", "/profile/avatar/");
        });
    });

    describe("profile links groups", () => {
        it("should render 4 links groups", async () => {
            renderComponent();
            expect(await screen.findAllByTestId("profile-links-group")).toHaveLength(4);
        });

        it("should pass correct props to albums group", async () => {
            renderComponent();
            const groups = await screen.findAllByTestId("profile-links-group");
            const albums = groups.find(
                (g) => g.getAttribute("data-group-header") === "Альбомы"
            );
            expect(albums).toBeDefined();
            expect(albums).toHaveAttribute(
                "data-cards-texts",
                "Любимые,Оценки,Прослушанные,Буду слушать"
            );
            expect(albums).toHaveAttribute(
                "data-links",
                "/profile/favourite/albums,/profile/rated/albums,/profile/listened/albums,/profile/wishlist/albums"
            );
            expect(albums).toHaveAttribute("data-mds", "3,2,4,3");
        });

        it("should pass correct props to playlists group", async () => {
            renderComponent();
            const groups = await screen.findAllByTestId("profile-links-group");
            const playlists = groups.find(
                (g) => g.getAttribute("data-group-header") === "Плейлисты"
            );
            expect(playlists).toHaveAttribute("data-cards-texts", "Любимые,Оценки");
            expect(playlists).toHaveAttribute(
                "data-links",
                "/profile/favourite/playlists,/profile/rated/playlists"
            );
        });

        it("should pass correct props to artists group", async () => {
            renderComponent();
            const groups = await screen.findAllByTestId("profile-links-group");
            const artists = groups.find(
                (g) => g.getAttribute("data-group-header") === "Исполнители"
            );
            expect(artists).toHaveAttribute("data-cards-texts", "Любимые");
            expect(artists).toHaveAttribute(
                "data-links",
                "/profile/favourite/artists"
            );
        });

        it("should pass correct props to reviews group", async () => {
            renderComponent();
            const groups = await screen.findAllByTestId("profile-links-group");
            const reviews = groups.find(
                (g) => g.getAttribute("data-group-header") === "Рецензии"
            );
            expect(reviews).toHaveAttribute("data-cards-texts", "Альбомы");
            expect(reviews).toHaveAttribute("data-links", "/profile/reviews/");
        });
    });
});