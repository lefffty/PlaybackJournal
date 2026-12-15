import { beforeEach, describe, expect, it, jest } from "@jest/globals";
import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";

import SongSearchDropdown from "./SongSearchDropdown";

describe("SongSearchDropdown component", () => {
    const mockSongs = [
        { id: 1, name: "Black Dog" },
        { id: 2, name: "Rock and Roll" },
        { id: 3, name: "Stairway to Heaven" },
        { id: 4, name: "Black Night" },
    ];

    const mockOnSelect = jest.fn();

    const renderComponent = (props = {}) =>
        render(
            <SongSearchDropdown
                songs={mockSongs}
                selectedIds={[]}
                onSelect={mockOnSelect}
                {...props}
            />
        );

    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe("input", () => {
        it("should render search input with default placeholder", () => {
            renderComponent();
            expect(screen.getByTestId("song-search-input")).toBeInTheDocument();
            expect(screen.getByPlaceholderText("Поиск песен...")).toBeInTheDocument();
        });

        it("should render custom placeholder", () => {
            renderComponent({ placeholder: "Find a song..." });
            expect(screen.getByPlaceholderText("Find a song...")).toBeInTheDocument();
        });

        it("should start with empty value", () => {
            renderComponent();
            expect(screen.getByTestId("song-search-input")).toHaveValue("");
        });
    });

    describe("filtering", () => {
        it("should not show dropdown before typing", () => {
            renderComponent();
            expect(screen.queryByTestId("song-search-dropdown")).not.toBeInTheDocument();
        });

        it("should show matching songs on query", () => {
            renderComponent();
            fireEvent.change(screen.getByTestId("song-search-input"), {
                target: { value: "black" },
            });
            expect(screen.getByTestId("song-search-dropdown")).toBeInTheDocument();
            expect(screen.getByTestId("song-search-item-1")).toBeInTheDocument();
            expect(screen.getByTestId("song-search-item-4")).toBeInTheDocument();
            expect(screen.queryByTestId("song-search-item-2")).not.toBeInTheDocument();
        });

        it("should be case-insensitive", () => {
            renderComponent();
            fireEvent.change(screen.getByTestId("song-search-input"), {
                target: { value: "STAIRWAY" },
            });
            expect(screen.getByTestId("song-search-item-3")).toBeInTheDocument();
        });

        it("should hide dropdown for whitespace-only query", () => {
            renderComponent();
            fireEvent.change(screen.getByTestId("song-search-input"), {
                target: { value: "   " },
            });
            expect(screen.queryByTestId("song-search-dropdown")).not.toBeInTheDocument();
        });

        it("should hide dropdown when no songs match", () => {
            renderComponent();
            fireEvent.change(screen.getByTestId("song-search-input"), {
                target: { value: "zzzzzz" },
            });
            expect(screen.queryByTestId("song-search-dropdown")).not.toBeInTheDocument();
        });

        it("should update dropdown as query changes", () => {
            renderComponent();
            const input = screen.getByTestId("song-search-input");
            fireEvent.change(input, { target: { value: "black" } });
            expect(screen.getByTestId("song-search-item-1")).toBeInTheDocument();
            fireEvent.change(input, { target: { value: "rock" } });
            expect(screen.queryByTestId("song-search-item-1")).not.toBeInTheDocument();
            expect(screen.getByTestId("song-search-item-2")).toBeInTheDocument();
        });
    });

    describe("selection", () => {
        it("should call onSelect with clicked song", () => {
            renderComponent();
            fireEvent.change(screen.getByTestId("song-search-input"), {
                target: { value: "black" },
            });
            fireEvent.click(screen.getByTestId("song-search-item-1"));
            expect(mockOnSelect).toHaveBeenCalledTimes(1);
            expect(mockOnSelect).toHaveBeenCalledWith({ id: 1, name: "Black Dog" });
        });

        it("should clear input and hide dropdown after selection", () => {
            renderComponent();
            fireEvent.change(screen.getByTestId("song-search-input"), {
                target: { value: "black" },
            });
            fireEvent.click(screen.getByTestId("song-search-item-1"));
            expect(screen.getByTestId("song-search-input")).toHaveValue("");
            expect(screen.queryByTestId("song-search-dropdown")).not.toBeInTheDocument();
        });

        it("should not call onSelect for already selected song", () => {
            renderComponent({ selectedIds: [1] });
            fireEvent.change(screen.getByTestId("song-search-input"), {
                target: { value: "black" },
            });
            fireEvent.click(screen.getByTestId("song-search-item-1"));
            expect(mockOnSelect).not.toHaveBeenCalled();
            expect(screen.getByTestId("song-search-input")).toHaveValue("");
            expect(screen.queryByTestId("song-search-dropdown")).not.toBeInTheDocument();
        });

        it("should still allow selecting a non-selected song", () => {
            renderComponent({ selectedIds: [1] });
            fireEvent.change(screen.getByTestId("song-search-input"), {
                target: { value: "black" },
            });
            fireEvent.click(screen.getByTestId("song-search-item-4"));
            expect(mockOnSelect).toHaveBeenCalledWith({ id: 4, name: "Black Night" });
        });
    });

    describe("empty songs list", () => {
        it("should not crash with empty songs array", () => {
            renderComponent({ songs: [] });
            expect(screen.getByTestId("song-search-input")).toBeInTheDocument();
            fireEvent.change(screen.getByTestId("song-search-input"), {
                target: { value: "black" },
            });
            expect(screen.queryByTestId("song-search-dropdown")).not.toBeInTheDocument();
        });
    });
});