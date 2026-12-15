import { beforeEach, describe, expect, it, jest } from "@jest/globals";
import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";

import SignUp from "./SignUp";

describe("SignUp component", () => {
    const mockSignup = jest.fn();

    const renderComponent = (props = {}) => {
        return render(
            <MemoryRouter initialEntries={["/signup/"]}>
                <Routes>
                    <Route
                        path="/signup/"
                        element={<SignUp signup={mockSignup} {...props} />}
                    />
                    <Route
                        path="/login"
                        element={<div data-testid="login-page">Login page</div>}
                    />
                </Routes>
            </MemoryRouter>
        );
    };

    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe("initial render", () => {
        it("should render all five input fields", () => {
            renderComponent();
            expect(screen.getByPlaceholderText("Enter email")).toBeInTheDocument();
            expect(screen.getByPlaceholderText("Enter first name")).toBeInTheDocument();
            expect(screen.getByPlaceholderText("Enter last name")).toBeInTheDocument();
            expect(screen.getByPlaceholderText("Enter username")).toBeInTheDocument();
            expect(screen.getByPlaceholderText("Enter password")).toBeInTheDocument();
        });

        it("should render all labels", () => {
            renderComponent();
            expect(screen.getByText("Email")).toBeInTheDocument();
            expect(screen.getByText("First name")).toBeInTheDocument();
            expect(screen.getByText("Last name")).toBeInTheDocument();
            expect(screen.getByText("Username")).toBeInTheDocument();
            expect(screen.getByText("Password")).toBeInTheDocument();
        });

        it("should render 'Sign up' button", () => {
            renderComponent();
            expect(
                screen.getByRole("button", { name: "Sign up" })
            ).toBeInTheDocument();
        });

        it("should start with all fields empty", () => {
            renderComponent();
            expect(screen.getByPlaceholderText("Enter email")).toHaveValue("");
            expect(screen.getByPlaceholderText("Enter first name")).toHaveValue("");
            expect(screen.getByPlaceholderText("Enter last name")).toHaveValue("");
            expect(screen.getByPlaceholderText("Enter username")).toHaveValue("");
            expect(screen.getByPlaceholderText("Enter password")).toHaveValue("");
        });

        it("should render email field with type='email'", () => {
            renderComponent();
            expect(screen.getByPlaceholderText("Enter email")).toHaveAttribute(
                "type",
                "email"
            );
        });

        it("should render password field with type='password'", () => {
            renderComponent();
            expect(screen.getByPlaceholderText("Enter password")).toHaveAttribute(
                "type",
                "password"
            );
        });
    });

    describe("typing updates fields", () => {
        it("should update email value on change", () => {
            renderComponent();
            const input = screen.getByPlaceholderText("Enter email");
            fireEvent.change(input, { target: { value: "test@example.com" } });
            expect(input).toHaveValue("test@example.com");
        });

        it("should update first name value on change", () => {
            renderComponent();
            const input = screen.getByPlaceholderText("Enter first name");
            fireEvent.change(input, { target: { value: "John" } });
            expect(input).toHaveValue("John");
        });

        it("should update last name value on change", () => {
            renderComponent();
            const input = screen.getByPlaceholderText("Enter last name");
            fireEvent.change(input, { target: { value: "Doe" } });
            expect(input).toHaveValue("Doe");
        });

        it("should update username value on change", () => {
            renderComponent();
            const input = screen.getByPlaceholderText("Enter username");
            fireEvent.change(input, { target: { value: "johndoe" } });
            expect(input).toHaveValue("johndoe");
        });

        it("should update password value on change", () => {
            renderComponent();
            const input = screen.getByPlaceholderText("Enter password");
            fireEvent.change(input, { target: { value: "secret123" } });
            expect(input).toHaveValue("secret123");
        });
    });

    describe("submission", () => {
        it("should call signup with correct payload", () => {
            renderComponent();

            fireEvent.change(screen.getByPlaceholderText("Enter email"), {
                target: { value: "test@example.com" },
            });
            fireEvent.change(screen.getByPlaceholderText("Enter first name"), {
                target: { value: "John" },
            });
            fireEvent.change(screen.getByPlaceholderText("Enter last name"), {
                target: { value: "Doe" },
            });
            fireEvent.change(screen.getByPlaceholderText("Enter username"), {
                target: { value: "johndoe" },
            });
            fireEvent.change(screen.getByPlaceholderText("Enter password"), {
                target: { value: "secret123" },
            });

            fireEvent.click(screen.getByRole("button", { name: "Sign up" }));

            expect(mockSignup).toHaveBeenCalledTimes(1);
            expect(mockSignup).toHaveBeenCalledWith({
                email: "test@example.com",
                first_name: "John",
                last_name: "Doe",
                username: "johndoe",
                password: "secret123",
            });
        });

        it("should call signup with empty strings when fields are empty", () => {
            renderComponent();
            fireEvent.click(screen.getByRole("button", { name: "Sign up" }));

            expect(mockSignup).toHaveBeenCalledWith({
                email: "",
                first_name: "",
                last_name: "",
                username: "",
                password: "",
            });
        });

        it("should navigate to /login after signup click", () => {
            renderComponent();
            fireEvent.click(screen.getByRole("button", { name: "Sign up" }));
            expect(screen.getByTestId("login-page")).toBeInTheDocument();
        });

        it("should call signup before navigating", () => {
            renderComponent();
            fireEvent.click(screen.getByRole("button", { name: "Sign up" }));

            expect(mockSignup).toHaveBeenCalled();
            expect(screen.getByTestId("login-page")).toBeInTheDocument();
        });
    });

    describe("payload shape", () => {
        it("should use snake_case keys (first_name, last_name)", () => {
            renderComponent();

            fireEvent.change(screen.getByPlaceholderText("Enter first name"), {
                target: { value: "A" },
            });
            fireEvent.change(screen.getByPlaceholderText("Enter last name"), {
                target: { value: "B" },
            });

            fireEvent.click(screen.getByRole("button", { name: "Sign up" }));

            const payload = mockSignup.mock.calls[0][0];
            expect(payload).toHaveProperty("first_name", "A");
            expect(payload).toHaveProperty("last_name", "B");
            expect(payload).not.toHaveProperty("firstName");
            expect(payload).not.toHaveProperty("lastName");
        });

        it("should send exactly 5 fields", () => {
            renderComponent();
            fireEvent.click(screen.getByRole("button", { name: "Sign up" }));
            const payload = mockSignup.mock.calls[0][0];
            expect(Object.keys(payload)).toHaveLength(5);
        });
    });
});