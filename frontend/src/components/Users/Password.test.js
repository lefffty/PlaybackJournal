import { beforeEach, describe, expect, it } from "@jest/globals";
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

    const getPasswordInputs = (container) => {
        const inputs = container.querySelectorAll('input[type="password"]');
        return {
            currentInput: inputs[0],
            newInput: inputs[1],
        };
    };

    beforeEach(() => {
        localStorage.clear();
        jest.resetAllMocks();
        UserService.setPassword.mockResolvedValue({ data: {} });
    });

    describe("authorization", () => {
        it("should render warning alert when not authenticated", () => {
            renderComponent({ authenticated: false });
            expect(screen.getByText(/You are not logged in/i)).toBeInTheDocument();
        });

        it("should render login link in warning alert", () => {
            renderComponent({ authenticated: false });
            const link = screen.getByRole("link", { name: "login" });
            expect(link).toHaveAttribute("href", "/login/");
        });

        it("should not render form when not authenticated", () => {
            const { container } = renderComponent({ authenticated: false });
            expect(
                container.querySelectorAll('input[type="password"]')
            ).toHaveLength(0);
            expect(
                screen.queryByRole("button", { name: "Submit" })
            ).not.toBeInTheDocument();
            expect(screen.queryByText("Set new password")).not.toBeInTheDocument();
        });

        it("should render form when authenticated", () => {
            renderComponent({ authenticated: true });
            expect(screen.getByText("Set new password")).toBeInTheDocument();
        });
    });

    describe("initial render", () => {
        it("should render card header 'Set new password'", () => {
            renderComponent();
            expect(screen.getByText("Set new password")).toBeInTheDocument();
        });

        it("should render both labels", () => {
            renderComponent();
            expect(screen.getByText("Current password")).toBeInTheDocument();
            expect(screen.getByText("New password")).toBeInTheDocument();
        });

        it("should render two password inputs", () => {
            const { container } = renderComponent();
            const inputs = container.querySelectorAll('input[type="password"]');
            expect(inputs).toHaveLength(2);
        });

        it("should start with both inputs empty", () => {
            const { container } = renderComponent();
            const { currentInput, newInput } = getPasswordInputs(container);
            expect(currentInput).toHaveValue("");
            expect(newInput).toHaveValue("");
        });

        it("should render Submit button", () => {
            renderComponent();
            expect(screen.getByRole("button", { name: "Submit" })).toBeInTheDocument();
        });
    });

    describe("controlled inputs", () => {
        it("should update current_password value on change", () => {
            const { container } = renderComponent();
            const { currentInput } = getPasswordInputs(container);
            fireEvent.change(currentInput, { target: { value: "oldpass" } });
            expect(currentInput).toHaveValue("oldpass");
        });

        it("should update new_password value on change", () => {
            const { container } = renderComponent();
            const { newInput } = getPasswordInputs(container);
            fireEvent.change(newInput, { target: { value: "newpass" } });
            expect(newInput).toHaveValue("newpass");
        });

        it("should not mix values between the two inputs", () => {
            const { container } = renderComponent();
            const { currentInput, newInput } = getPasswordInputs(container);
            fireEvent.change(currentInput, { target: { value: "aaa" } });
            fireEvent.change(newInput, { target: { value: "bbb" } });
            expect(currentInput).toHaveValue("aaa");
            expect(newInput).toHaveValue("bbb");
        });
    });

    describe("validation", () => {
        it("should not call API when both fields are empty", () => {
            renderComponent();
            fireEvent.click(screen.getByRole("button", { name: "Submit" }));
            expect(UserService.setPassword).not.toHaveBeenCalled();
        });

        it("should show both validation error texts when both empty", () => {
            renderComponent();
            fireEvent.click(screen.getByRole("button", { name: "Submit" }));
            expect(screen.getByText("Enter current_password")).toBeInTheDocument();
            expect(screen.getByText("Enter new_password")).toBeInTheDocument();
        });

        it("should not show validation errors initially", () => {
            renderComponent();
            expect(
                screen.queryByText("Enter current_password")
            ).not.toBeInTheDocument();
            expect(screen.queryByText("Enter new_password")).not.toBeInTheDocument();
        });

        it("should not call API when only current password is filled", () => {
            const { container } = renderComponent();
            const { currentInput } = getPasswordInputs(container);
            fireEvent.change(currentInput, { target: { value: "old" } });
            fireEvent.click(screen.getByRole("button", { name: "Submit" }));
            expect(UserService.setPassword).not.toHaveBeenCalled();
        });

        it("should show only new_password error when current is filled", () => {
            const { container } = renderComponent();
            const { currentInput } = getPasswordInputs(container);
            fireEvent.change(currentInput, { target: { value: "old" } });
            fireEvent.click(screen.getByRole("button", { name: "Submit" }));
            expect(screen.getByText("Enter new_password")).toBeInTheDocument();
            expect(
                screen.queryByText("Enter current_password")
            ).not.toBeInTheDocument();
        });

        it("should show only current_password error when new is filled", () => {
            const { container } = renderComponent();
            const { newInput } = getPasswordInputs(container);
            fireEvent.change(newInput, { target: { value: "new" } });
            fireEvent.click(screen.getByRole("button", { name: "Submit" }));
            expect(screen.getByText("Enter current_password")).toBeInTheDocument();
            expect(screen.queryByText("Enter new_password")).not.toBeInTheDocument();
        });
    });

    describe("successful submission", () => {
        it("should call setPassword with current and new password", () => {
            const { container } = renderComponent();
            const { currentInput, newInput } = getPasswordInputs(container);
            fireEvent.change(currentInput, { target: { value: "old123" } });
            fireEvent.change(newInput, { target: { value: "new456" } });
            fireEvent.click(screen.getByRole("button", { name: "Submit" }));
            expect(UserService.setPassword).toHaveBeenCalledTimes(1);
            expect(UserService.setPassword).toHaveBeenCalledWith({
                current_password: "old123",
                new_password: "new456",
            });
        });

        it("should navigate back after successful submit", async () => {
            const { container } = renderComponent({
                initialEntries: ["/profile/", "/profile/password/"],
            });
            const { currentInput, newInput } = getPasswordInputs(container);
            fireEvent.change(currentInput, { target: { value: "old123" } });
            fireEvent.change(newInput, { target: { value: "new456" } });
            fireEvent.click(screen.getByRole("button", { name: "Submit" }));

            expect(await screen.findByTestId("profile-page")).toBeInTheDocument();
        });

        it("should not submit again after navigation", async () => {
            const { container } = renderComponent({
                initialEntries: ["/profile/", "/profile/password/"],
            });
            const { currentInput, newInput } = getPasswordInputs(container);
            fireEvent.change(currentInput, { target: { value: "old123" } });
            fireEvent.change(newInput, { target: { value: "new456" } });
            fireEvent.click(screen.getByRole("button", { name: "Submit" }));

            await screen.findByTestId("profile-page");
            expect(UserService.setPassword).toHaveBeenCalledTimes(1);
        });
    });

    describe("API error handling (current behavior)", () => {
        it("should not navigate if API fails", async () => {
            UserService.setPassword.mockRejectedValueOnce(
                new Error("Network error")
            );
            const { container } = renderComponent({
                initialEntries: ["/profile/", "/profile/password/"],
            });
            const { currentInput, newInput } = getPasswordInputs(container);
            fireEvent.change(currentInput, { target: { value: "old123" } });
            fireEvent.change(newInput, { target: { value: "new456" } });
            fireEvent.click(screen.getByRole("button", { name: "Submit" }));

            await waitFor(() => {
                expect(UserService.setPassword).toHaveBeenCalled();
            });
            expect(screen.queryByTestId("profile-page")).not.toBeInTheDocument();
            expect(screen.getByText("Set new password")).toBeInTheDocument();
        });
    });
});