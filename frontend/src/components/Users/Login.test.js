import { beforeEach, describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";

import Login from "./Login";

describe("Login component", () => {
    const mockLogin = jest.fn();

    const renderComponent = (props = {}) => {
        return render(
            <MemoryRouter initialEntries={["/login/"]}>
                <Routes>
                    <Route
                        path="/login/"
                        element={<Login login={mockLogin} {...props} />}
                    />
                    <Route
                        path="/albums"
                        element={<div data-testid="albums-page">Albums page</div>}
                    />
                    <Route
                        path="/albums/"
                        element={<div data-testid="albums-page">Albums page</div>}
                    />
                </Routes>
            </MemoryRouter>
        );
    };

    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe("initial render", () => {
        it("should render email input", () => {
            renderComponent();
            expect(screen.getByPlaceholderText("Enter email")).toBeInTheDocument();
        });

        it("should render password input", () => {
            renderComponent();
            expect(
                screen.getByPlaceholderText("Enter password")
            ).toBeInTheDocument();
        });

        it("should render email label", () => {
            renderComponent();
            expect(screen.getByText("Email")).toBeInTheDocument();
        });

        it("should render password label", () => {
            renderComponent();
            expect(screen.getByText("Password")).toBeInTheDocument();
        });

        it("should render Login button", () => {
            renderComponent();
            expect(
                screen.getByRole("button", { name: "Login" })
            ).toBeInTheDocument();
        });

        it("should start with both fields empty", () => {
            renderComponent();
            expect(screen.getByPlaceholderText("Enter email")).toHaveValue("");
            expect(screen.getByPlaceholderText("Enter password")).toHaveValue("");
        });

        it("should render email input with type='email'", () => {
            renderComponent();
            expect(screen.getByPlaceholderText("Enter email")).toHaveAttribute(
                "type",
                "email"
            );
        });

        it("should render password input with type='password'", () => {
            renderComponent();
            expect(screen.getByPlaceholderText("Enter password")).toHaveAttribute(
                "type",
                "password"
            );
        });
    });

    describe("controlled inputs", () => {
        it("should update email value on change", () => {
            renderComponent();
            const input = screen.getByPlaceholderText("Enter email");
            fireEvent.change(input, { target: { value: "test@example.com" } });
            expect(input).toHaveValue("test@example.com");
        });

        it("should update password value on change", () => {
            renderComponent();
            const input = screen.getByPlaceholderText("Enter password");
            fireEvent.change(input, { target: { value: "secret123" } });
            expect(input).toHaveValue("secret123");
        });

        it("should not mix values between the two inputs", () => {
            renderComponent();
            const emailInput = screen.getByPlaceholderText("Enter email");
            const passwordInput = screen.getByPlaceholderText("Enter password");
            fireEvent.change(emailInput, { target: { value: "a@b.com" } });
            fireEvent.change(passwordInput, { target: { value: "pass" } });
            expect(emailInput).toHaveValue("a@b.com");
            expect(passwordInput).toHaveValue("pass");
        });
    });

    describe("submission", () => {
        it("should call login with correct payload", () => {
            renderComponent();

            fireEvent.change(screen.getByPlaceholderText("Enter email"), {
                target: { value: "test@example.com" },
            });
            fireEvent.change(screen.getByPlaceholderText("Enter password"), {
                target: { value: "secret123" },
            });

            fireEvent.click(screen.getByRole("button", { name: "Login" }));

            expect(mockLogin).toHaveBeenCalledTimes(1);
            expect(mockLogin).toHaveBeenCalledWith({
                email: "test@example.com",
                password: "secret123",
            });
        });

        it("should call login with empty strings when fields are empty", () => {
            renderComponent();
            fireEvent.click(screen.getByRole("button", { name: "Login" }));

            expect(mockLogin).toHaveBeenCalledWith({
                email: "",
                password: "",
            });
        });

        it("should navigate to /albums after login click", () => {
            renderComponent();
            fireEvent.click(screen.getByRole("button", { name: "Login" }));
            expect(screen.getByTestId("albums-page")).toBeInTheDocument();
        });

        it("should call login before navigating", () => {
            renderComponent();
            fireEvent.click(screen.getByRole("button", { name: "Login" }));

            expect(mockLogin).toHaveBeenCalled();
            expect(screen.getByTestId("albums-page")).toBeInTheDocument();
        });

        it("should not navigate when user does not click Login", () => {
            renderComponent();
            expect(screen.queryByTestId("albums-page")).not.toBeInTheDocument();
        });
    });

    describe("payload shape", () => {
        it("should use lowercase 'email' and 'password' keys", () => {
            renderComponent();
            fireEvent.click(screen.getByRole("button", { name: "Login" }));

            const payload = mockLogin.mock.calls[0][0];
            expect(payload).toHaveProperty("email");
            expect(payload).toHaveProperty("password");
            expect(Object.keys(payload)).toHaveLength(2);
        });

        it("should not include extra fields in payload", () => {
            renderComponent();
            fireEvent.click(screen.getByRole("button", { name: "Login" }));

            const payload = mockLogin.mock.calls[0][0];
            expect(payload).toEqual({
                email: "",
                password: "",
            });
        });
    });
});