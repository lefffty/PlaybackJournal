import { beforeEach, describe, expect, it, jest } from "@jest/globals";
import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";

import SelectedSongsList from "./SelectedSongsList";

describe("SelectedSongsList component", () => {
    const mockSongs = [
        { id: 1, name: "Black Dog" },
        { id: 2, name: "Rock and Roll" },
        { id: 3, name: "Stairway to Heaven" },
    ];

    const mockOnRemove = jest.fn();

    const renderComponent = (props = {}) =>
        render(<SelectedSongsList songs={mockSongs} onRemove={mockOnRemove} {...props} />);

    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe("empty state", () => {
        it("should render nothing when songs is empty", () => {
            const { container } = renderComponent({ songs: [] });
            expect(container).toBeEmptyDOMElement();
            expect(screen.queryByTestId("selected-songs-list")).not.toBeInTheDocument();
        });
    });

    describe("content", () => {
        it("should render list container when songs are present", () => {
            renderComponent();
            expect(screen.getByTestId("selected-songs-list")).toBeInTheDocument();
        });

        it("should render all songs", () => {
            renderComponent();
            expect(screen.getAllByTestId(/selected-song-item-/)).toHaveLength(3);
        });

        it("should render each song name", () => {
            renderComponent();
            expect(screen.getByText("Black Dog")).toBeInTheDocument();
            expect(screen.getByText("Rock and Roll")).toBeInTheDocument();
            expect(screen.getByText("Stairway to Heaven")).toBeInTheDocument();
        });

        it("should render remove button for each song", () => {
            renderComponent();
            expect(screen.getByTestId("selected-song-remove-1")).toBeInTheDocument();
            expect(screen.getByTestId("selected-song-remove-2")).toBeInTheDocument();
            expect(screen.getByTestId("selected-song-remove-3")).toBeInTheDocument();
        });
    });

    describe("callbacks", () => {
        it("should call onRemove with correct song id", () => {
            renderComponent();
            fireEvent.click(screen.getByTestId("selected-song-remove-2"));
            expect(mockOnRemove).toHaveBeenCalledTimes(1);
            expect(mockOnRemove).toHaveBeenCalledWith(2);
        });

        it("should call onRemove with different ids for different buttons", () => {
            renderComponent();
            fireEvent.click(screen.getByTestId("selected-song-remove-1"));
            fireEvent.click(screen.getByTestId("selected-song-remove-3"));
            expect(mockOnRemove).toHaveBeenNthCalledWith(1, 1);
            expect(mockOnRemove).toHaveBeenNthCalledWith(2, 3);
        });

        it("should not call onRemove when no button clicked", () => {
            renderComponent();
            expect(mockOnRemove).not.toHaveBeenCalled();
        });
    });
});