import { beforeEach, describe, expect, it, jest } from "@jest/globals";
import "@testing-library/jest-dom";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";

import Password from "./Password";
import UserService from "../../services/UserService";

jest.mock("../../services/UserService", () => ({
    __esModule: true,
    default: {
        setPassword: jest.fn(),
    },
}));

describe("Password component", () => {
    const renderComponent = ({
        authenticated = true,
        initialEntries = ["/profile/password/"],
    } = {}) => {
        if (authenticated) {
            localStorage.setItem("auth_token", "test-token");
        } else {
            localStorage.removeItem("auth_token");
        }

        return render(
            <MemoryRouter initialEntries={initialEntries}>
                <Routes>
                    <Route path="/profile/password/" element={<Password />} />
                    <Route
                        path="/profile/"
                        element={<div data-testid="profile-page">Profile page</div>}
                    />
                    <Route
                        path="/login/"
                        element={<div data-testid="login-page">Login page</div>}
                    />
                </Routes>
            </MemoryRouter>
        );
    };

    beforeEach(() => {
        localStorage.clear();
        jest.resetAllMocks();
        UserService.setPassword.mockResolvedValue({ data: {} });
    });

    describe("authorization", () => {
        it("should render warning alert when not authenticated", () => {
            renderComponent({ authenticated: false });
            expect(
                screen.getByTestId("password-form-unauthorized")
            ).toBeInTheDocument();
        });

        it("should not render form when not authenticated", () => {
            renderComponent({ authenticated: false });
            expect(screen.queryByTestId("password-card")).not.toBeInTheDocument();
        });

        it("should render form when authenticated", () => {
            renderComponent();
            expect(screen.getByTestId("password-card")).toBeInTheDocument();
        });
    });

    describe("initial render", () => {
        it("should render two password inputs", () => {
            renderComponent();
            expect(
                screen.getByTestId("password-current-input")
            ).toHaveAttribute("type", "password");
            expect(screen.getByTestId("password-new-input")).toHaveAttribute(
                "type",
                "password"
            );
        });

        it("should start with both inputs empty", () => {
            renderComponent();
            expect(screen.getByTestId("password-current-input")).toHaveValue("");
            expect(screen.getByTestId("password-new-input")).toHaveValue("");
        });

        it("should render submit button", () => {
            renderComponent();
            expect(
                screen.getByTestId("password-submit-btn")
            ).toHaveTextContent("Submit");
        });
    });

    describe("validation", () => {
        it("should not call API when both fields are empty", () => {
            renderComponent();
            fireEvent.click(screen.getByTestId("password-submit-btn"));
            expect(UserService.setPassword).not.toHaveBeenCalled();
        });

        it("should mark both inputs invalid when submitted empty", () => {
            renderComponent();
            fireEvent.click(screen.getByTestId("password-submit-btn"));
            expect(screen.getByTestId("password-current-input")).toHaveClass(
                "is-invalid"
            );
            expect(screen.getByTestId("password-new-input")).toHaveClass(
                "is-invalid"
            );
        });

        it("should clear field error when typing", () => {
            renderComponent();
            fireEvent.click(screen.getByTestId("password-submit-btn"));
            expect(screen.getByTestId("password-current-input")).toHaveClass(
                "is-invalid"
            );

            fireEvent.change(screen.getByTestId("password-current-input"), {
                target: { value: "old" },
            });
            expect(screen.getByTestId("password-current-input")).not.toHaveClass(
                "is-invalid"
            );
        });

        it("should not call API when only current password is filled", () => {
            renderComponent();
            fireEvent.change(screen.getByTestId("password-current-input"), {
                target: { value: "old" },
            });
            fireEvent.click(screen.getByTestId("password-submit-btn"));
            expect(UserService.setPassword).not.toHaveBeenCalled();
            expect(screen.getByTestId("password-new-input")).toHaveClass(
                "is-invalid"
            );
        });
    });

    describe("successful submission", () => {
        it("should call setPassword with correct payload", async () => {
            renderComponent();
            fireEvent.change(screen.getByTestId("password-current-input"), {
                target: { value: "old123" },
            });
            fireEvent.change(screen.getByTestId("password-new-input"), {
                target: { value: "new456" },
            });
            fireEvent.click(screen.getByTestId("password-submit-btn"));

            await waitFor(() => {
                expect(UserService.setPassword).toHaveBeenCalledWith({
                    current_password: "old123",
                    new_password: "new456",
                });
            });
        });

        it("should navigate back after successful submit", async () => {
            renderComponent({
                initialEntries: ["/profile/", "/profile/password/"],
            });
            fireEvent.change(screen.getByTestId("password-current-input"), {
                target: { value: "old123" },
            });
            fireEvent.change(screen.getByTestId("password-new-input"), {
                target: { value: "new456" },
            });
            fireEvent.click(screen.getByTestId("password-submit-btn"));

            expect(await screen.findByTestId("profile-page")).toBeInTheDocument();
        });
    });

    describe("API error handling", () => {
        it("should show error alert when API fails", async () => {
            UserService.setPassword.mockRejectedValueOnce(
                new Error("Network error")
            );
            renderComponent();
            fireEvent.change(screen.getByTestId("password-current-input"), {
                target: { value: "old123" },
            });
            fireEvent.change(screen.getByTestId("password-new-input"), {
                target: { value: "new456" },
            });
            fireEvent.click(screen.getByTestId("password-submit-btn"));

            expect(
                await screen.findByTestId("password-form-api-error")
            ).toBeInTheDocument();
        });

        it("should not navigate when API fails", async () => {
            UserService.setPassword.mockRejectedValueOnce(
                new Error("Network error")
            );
            renderComponent({
                initialEntries: ["/profile/", "/profile/password/"],
            });
            fireEvent.change(screen.getByTestId("password-current-input"), {
                target: { value: "old123" },
            });
            fireEvent.change(screen.getByTestId("password-new-input"), {
                target: { value: "new456" },
            });
            fireEvent.click(screen.getByTestId("password-submit-btn"));

            await screen.findByTestId("password-form-api-error");
            expect(screen.queryByTestId("profile-page")).not.toBeInTheDocument();
        });

        it("should disable submit button while request is pending", async () => {
            UserService.setPassword.mockReturnValueOnce(new Promise(() => {}));
            renderComponent();
            fireEvent.change(screen.getByTestId("password-current-input"), {
                target: { value: "old123" },
            });
            fireEvent.change(screen.getByTestId("password-new-input"), {
                target: { value: "new456" },
            });
            fireEvent.click(screen.getByTestId("password-submit-btn"));

            await waitFor(() => {
                expect(screen.getByTestId("password-submit-btn")).toBeDisabled();
            });
        });
    });
});