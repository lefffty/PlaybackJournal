import { beforeEach, describe, expect, it, jest } from "@jest/globals";
import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";

import DeletePlaylistModal from "./DeletePlaylistModal";

describe("DeletePlaylistModal component", () => {
    const mockOnHide = jest.fn();
    const mockOnConfirm = jest.fn();

    const renderComponent = (props = {}) => {
        return render(
            <DeletePlaylistModal
                show={true}
                onHide={mockOnHide}
                onConfirm={mockOnConfirm}
                {...props}
            />
        );
    };

    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe("visibility", () => {
        it("should render modal when show is true", () => {
            renderComponent({ show: true });
            expect(
                screen.getByTestId("delete-playlist-modal")
            ).toBeInTheDocument();
        });

        it("should not render modal content when show is false", () => {
            renderComponent({ show: false });
            expect(
                screen.queryByTestId("delete-playlist-modal")
            ).not.toBeInTheDocument();
            expect(
                screen.queryByText("Подтверждение")
            ).not.toBeInTheDocument();
            expect(
                screen.queryByTestId("delete-playlist-confirm-btn")
            ).not.toBeInTheDocument();
        });
    });

    describe("content", () => {
        it("should render modal title", () => {
            renderComponent();
            expect(screen.getByText("Подтверждение")).toBeInTheDocument();
        });

        it("should render confirmation body text", () => {
            renderComponent();
            expect(
                screen.getByText("Вы уверены, что хотите удалить плейлист?")
            ).toBeInTheDocument();
        });

        it("should render confirm button with label 'Да'", () => {
            renderComponent();
            const btn = screen.getByTestId("delete-playlist-confirm-btn");
            expect(btn).toBeInTheDocument();
            expect(btn).toHaveTextContent("Да");
        });

        it("should render cancel button with label 'Нет'", () => {
            renderComponent();
            const btn = screen.getByTestId("delete-playlist-cancel-btn");
            expect(btn).toBeInTheDocument();
            expect(btn).toHaveTextContent("Нет");
        });

        it("should render header close button", () => {
            renderComponent();
            // react-bootstrap Modal.Header closeButton → button с aria-label="Close"
            expect(
                screen.getByRole("button", { name: /close/i })
            ).toBeInTheDocument();
        });
    });

    describe("callbacks", () => {
        it("should call onConfirm when 'Да' button is clicked", () => {
            renderComponent();
            fireEvent.click(screen.getByTestId("delete-playlist-confirm-btn"));
            expect(mockOnConfirm).toHaveBeenCalledTimes(1);
        });

        it("should call onHide when 'Нет' button is clicked", () => {
            renderComponent();
            fireEvent.click(screen.getByTestId("delete-playlist-cancel-btn"));
            expect(mockOnHide).toHaveBeenCalledTimes(1);
        });

        it("should call onHide when header close button is clicked", () => {
            renderComponent();
            fireEvent.click(screen.getByRole("button", { name: /close/i }));
            expect(mockOnHide).toHaveBeenCalledTimes(1);
        });

        it("should not call onHide when 'Да' button is clicked", () => {
            renderComponent();
            fireEvent.click(screen.getByTestId("delete-playlist-confirm-btn"));
            expect(mockOnHide).not.toHaveBeenCalled();
        });

        it("should not call onConfirm when 'Нет' button is clicked", () => {
            renderComponent();
            fireEvent.click(screen.getByTestId("delete-playlist-cancel-btn"));
            expect(mockOnConfirm).not.toHaveBeenCalled();
        });

        it("should not call onConfirm when header close button is clicked", () => {
            renderComponent();
            fireEvent.click(screen.getByRole("button", { name: /close/i }));
            expect(mockOnConfirm).not.toHaveBeenCalled();
        });
    });
});