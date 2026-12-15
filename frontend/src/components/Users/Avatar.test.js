import {
    afterAll,
    beforeAll,
    beforeEach,
    describe,
    expect,
    it,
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

    const renderComponent = () => {
        return render(
            <MemoryRouter initialEntries={["/profile/avatar/"]}>
                <Routes>
                    <Route path="/profile/avatar/" element={<Avatar />} />
                    <Route
                        path="/profile"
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
        jest.resetAllMocks();
        UserService.setAvatar.mockResolvedValue({ data: {} });
    });

    describe("initial render", () => {
        it("should render file input", () => {
            renderComponent();
            expect(screen.getByLabelText("Choose image")).toBeInTheDocument();
        });

        it("should render file input with type='file'", () => {
            renderComponent();
            expect(screen.getByLabelText("Choose image")).toHaveAttribute(
                "type",
                "file"
            );
        });

        it("should render file input with accept='.png, .jpg'", () => {
            renderComponent();
            expect(screen.getByLabelText("Choose image")).toHaveAttribute(
                "accept",
                ".png, .jpg"
            );
        });

        it("should render 'Choose image' label", () => {
            renderComponent();
            expect(screen.getByText("Choose image")).toBeInTheDocument();
        });

        it("should render Submit button", () => {
            renderComponent();
            expect(
                screen.getByRole("button", { name: "Submit" })
            ).toBeInTheDocument();
        });

        it("should not call setAvatar on mount", () => {
            renderComponent();
            expect(UserService.setAvatar).not.toHaveBeenCalled();
        });
    });

    describe("submit without file", () => {
        it("should not call setAvatar when no file selected", () => {
            renderComponent();
            userEvent.click(screen.getByRole("button", { name: "Submit" }));
            expect(UserService.setAvatar).not.toHaveBeenCalled();
        });

        it("should not navigate when no file selected", () => {
            renderComponent();
            userEvent.click(screen.getByRole("button", { name: "Submit" }));
            expect(screen.queryByTestId("profile-page")).not.toBeInTheDocument();
        });
    });

    describe("submit with file", () => {
        it("should call setAvatar with base64 avatar", () => {
            renderComponent();
            const file = new File(["content"], "avatar.png", {
                type: "image/png",
            });
            selectFile(file);

            userEvent.click(screen.getByRole("button", { name: "Submit" }));

            expect(UserService.setAvatar).toHaveBeenCalledTimes(1);
            expect(UserService.setAvatar).toHaveBeenCalledWith({
                avatar: "data:image/png;base64,MOCKED",
            });
        });

        it("should navigate to /profile after successful upload", async () => {
            renderComponent();
            const file = new File(["content"], "avatar.png", {
                type: "image/png",
            });
            selectFile(file);

            userEvent.click(screen.getByRole("button", { name: "Submit" }));

            expect(await screen.findByTestId("profile-page")).toBeInTheDocument();
        });

        it("should accept .jpg files", async () => {
            renderComponent();
            const file = new File(["content"], "avatar.jpg", {
                type: "image/jpeg",
            });
            selectFile(file);

            userEvent.click(screen.getByRole("button", { name: "Submit" }));

            expect(UserService.setAvatar).toHaveBeenCalledTimes(1);
        });
    });

    describe("API error handling (current behavior)", () => {
        it("should not navigate when setAvatar fails", async () => {
            UserService.setAvatar.mockRejectedValueOnce(
                new Error("Upload failed")
            );
            renderComponent();
            const file = new File(["content"], "avatar.png", {
                type: "image/png",
            });
            selectFile(file);

            userEvent.click(screen.getByRole("button", { name: "Submit" }));

            await waitFor(() => {
                expect(UserService.setAvatar).toHaveBeenCalled();
            });
            expect(screen.queryByTestId("profile-page")).not.toBeInTheDocument();
            expect(screen.getByText("Choose image")).toBeInTheDocument();
        });
    });
});