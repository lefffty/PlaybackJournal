import { describe, expect, it, vi } from "vitest";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import AlbumSongsList from "./AlbumSongsList";

vi.mock("../Common/ScaleRating/ScaleRating", () => ({
  default: () => {
    <div data-testid="scale-rating">ScaleRating Mock</div>;
  },
}));

vi.mock("./AlbumSongsListEntry", () => ({
  default: () => {
    <div data-testid="album-song-list-entry"></div>;
  },
}));

describe("AlbumSongsList Component", () => {
  const token = "1234";
  const album = {
    songs: [{ id: 1, name: "test-song-name", duration: "00:03:12" }],
  };
  const songsRatings = [{ song: 1, rating: 4 }];
  const mockOnSongRatingChange = vi.fn();

  const renderComponent = (props = {}) => {
    return render(
      <MemoryRouter>
        <AlbumSongsList
          album={album}
          songsRatings={songsRatings}
          onSongRatingChange={mockOnSongRatingChange}
          token={token}
        />
      </MemoryRouter>,
    );
  };

  it("should correctly render list of songs title", () => {
    renderComponent();
    const title = screen.getByTestId("album-songs-list-title");
    expect(title).toHaveTextContent("Список песен:");
  });

  it("should correctly render list of songs", () => {
    renderComponent();
    const songs = screen.getAllByTestId("album-song-list-entry");
    expect(songs.length).toBe(1);
  });
});
