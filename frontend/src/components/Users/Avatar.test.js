import {
    afterAll,
    beforeAll,
    beforeEach,
    describe,
    expect,
    it,
    jest,
} from "@jest/globals";
import "@testing-library/jest-dom";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";

import Avatar from "./Avatar";
import UserService from "../../services/UserService";

jest.mock("../../services/UserService", () => ({
    __esModule: true,
    default: {
        setAvatar: jest.fn(),
    },
}));

describe("Avatar component", () => {
    let originalFileReader;

    beforeAll(() => {
        originalFileReader = global.FileReader;
        global.FileReader = class MockFileReader {
            constructor() {
                this.result = null;
                this.onload = null;
            }
            readAsDataURL() {
                this.result = "data:image/png;base64,MOCKED";
                if (this.onload) this.onload();
            }
        };
    });

    afterAll(() => {
        global.FileReader = originalFileReader;
    });

    const renderComponent = ({ authenticated = true } = {}) => {
        if (authenticated) {
            localStorage.setItem("auth_token", "test-token");
        } else {
            localStorage.removeItem("auth_token");
        }
        return render(
            <MemoryRouter initialEntries={["/profile/avatar/"]}>
                <Routes>
                    <Route path="/profile/avatar/" element={<Avatar />} />
                    <Route
                        path="/profile"
                        element={<div data-testid="profile-page">Profile page</div>}
                    />
                    <Route
                        path="/profile/"
                        element={<div data-testid="profile-page">Profile page</div>}
                    />
                </Routes>
            </MemoryRouter>
        );
    };

    const selectFile = (file) => {
        const input = screen.getByLabelText("Choose image");
        userEvent.upload(input, file);
    };

    beforeEach(() => {
        localStorage.clear();
        jest.resetAllMocks();
        UserService.setAvatar.mockResolvedValue({ data: {} });
    });

    // ────────────────────────────────────────────────────────
    describe("authorization", () => {
        it("should render warning alert when not authenticated", () => {
            renderComponent({ authenticated: false });
            expect(screen.getByTestId("avatar-unauthorized")).toBeInTheDocument();
            expect(screen.queryByTestId("avatar-card")).not.toBeInTheDocument();
        });

        it("should render form when authenticated", () => {
            renderComponent({ authenticated: true });
            expect(screen.getByTestId("avatar-card")).toBeInTheDocument();
        });
    });

    // ────────────────────────────────────────────────────────
    describe("initial render", () => {
        it("should render file input with type='file'", () => {
            renderComponent();
            expect(screen.getByTestId("avatar-file-input")).toHaveAttribute(
                "type",
                "file"
            );
        });

        it("should render file input with accept='.png, .jpg'", () => {
            renderComponent();
            expect(screen.getByTestId("avatar-file-input")).toHaveAttribute(
                "accept",
                ".png, .jpg"
            );
        });

        it("should render 'Choose image' text", () => {
            renderComponent();
            expect(screen.getByText("Choose image")).toBeInTheDocument();
        });

        it("should render Submit button", () => {
            renderComponent();
            expect(
                screen.getByRole("button", { name: "Submit" })
            ).toBeInTheDocument();
        });

        it("should not render preview initially", () => {
            renderComponent();
            expect(screen.queryByTestId("avatar-preview")).not.toBeInTheDocument();
        });

        it("should not call setAvatar on mount", () => {
            renderComponent();
            expect(UserService.setAvatar).not.toHaveBeenCalled();
        });
    });

    // ────────────────────────────────────────────────────────
    describe("file selection", () => {
        it("should show preview after selecting file", () => {
            renderComponent();
            selectFile(new File(["content"], "avatar.png", { type: "image/png" }));
            expect(screen.getByTestId("avatar-preview")).toBeInTheDocument();
        });

        it("should show validation error for non-image file", () => {
            renderComponent();
            selectFile(new File(["content"], "notes.txt", { type: "text/plain" }));
            expect(
                screen.getByTestId("avatar-validation-error")
            ).toBeInTheDocument();
            expect(screen.queryByTestId("avatar-preview")).not.toBeInTheDocument();
        });
    });

    // ────────────────────────────────────────────────────────
    describe("submit without file", () => {
        it("should not call setAvatar when no file selected", () => {
            renderComponent();
            userEvent.click(screen.getByRole("button", { name: "Submit" }));
            expect(UserService.setAvatar).not.toHaveBeenCalled();
        });

        it("should show validation error when no file selected", () => {
            renderComponent();
            userEvent.click(screen.getByRole("button", { name: "Submit" }));
            expect(
                screen.getByTestId("avatar-validation-error")
            ).toBeInTheDocument();
        });

        it("should not navigate when no file selected", () => {
            renderComponent();
            userEvent.click(screen.getByRole("button", { name: "Submit" }));
            expect(screen.queryByTestId("profile-page")).not.toBeInTheDocument();
        });
    });

    // ────────────────────────────────────────────────────────
    describe("submit with file", () => {
        it("should call setAvatar with base64 avatar", () => {
            renderComponent();
            selectFile(new File(["content"], "avatar.png", { type: "image/png" }));

            userEvent.click(screen.getByRole("button", { name: "Submit" }));

            expect(UserService.setAvatar).toHaveBeenCalledTimes(1);
            expect(UserService.setAvatar).toHaveBeenCalledWith({
                avatar: "data:image/png;base64,MOCKED",
            });
        });

        it("should navigate to /profile after successful upload", async () => {
            renderComponent();
            selectFile(new File(["content"], "avatar.png", { type: "image/png" }));

            userEvent.click(screen.getByRole("button", { name: "Submit" }));

            expect(await screen.findByTestId("profile-page")).toBeInTheDocument();
        });

        it("should accept .jpg files", () => {
            renderComponent();
            selectFile(new File(["content"], "avatar.jpg", { type: "image/jpeg" }));

            userEvent.click(screen.getByRole("button", { name: "Submit" }));

            expect(UserService.setAvatar).toHaveBeenCalledTimes(1);
        });
    });

    // ────────────────────────────────────────────────────────
    describe("API error handling", () => {
        it("should show api error alert when setAvatar fails", async () => {
            UserService.setAvatar.mockRejectedValueOnce(
                new Error("Upload failed")
            );
            renderComponent();
            selectFile(new File(["content"], "avatar.png", { type: "image/png" }));

            userEvent.click(screen.getByRole("button", { name: "Submit" }));

            expect(
                await screen.findByTestId("avatar-api-error")
            ).toBeInTheDocument();
        });

        it("should not navigate when setAvatar fails", async () => {
            UserService.setAvatar.mockRejectedValueOnce(
                new Error("Upload failed")
            );
            renderComponent();
            selectFile(new File(["content"], "avatar.png", { type: "image/png" }));

            userEvent.click(screen.getByRole("button", { name: "Submit" }));

            await screen.findByTestId("avatar-api-error");
            expect(screen.queryByTestId("profile-page")).not.toBeInTheDocument();
        });

        it("should disable submit button while request is pending", async () => {
            UserService.setAvatar.mockReturnValueOnce(new Promise(() => {}));
            renderComponent();
            selectFile(new File(["content"], "avatar.png", { type: "image/png" }));

            userEvent.click(screen.getByRole("button", { name: "Submit" }));

            await waitFor(() => {
                expect(screen.getByTestId("avatar-submit-btn")).toBeDisabled();
            });
        });
    });
});