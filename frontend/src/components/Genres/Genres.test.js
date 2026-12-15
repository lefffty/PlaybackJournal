import { beforeEach, describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import Genres from "./Genres";
import GenreService from "../../services/GenreService";

jest.mock("../../services/GenreService", () => ({
  __esModule: true,
  default: {
    readGenres: jest.fn(),
  },
}));

describe("Genres component", () => {
  const mockGenres = {
    count: 2,
    next: null,
    previous: null,
    results: [
      {
        id: 1,
        name: "Хард-рок",
        description:
          "Хард-рок или хеви-рок — жанр рок-музыки, характеризующийся выделенной ролью ритм-секции.",
      },
      {
        id: 2,
        name: "Блюз-рок",
        description:
          "Блюз-рок — гибридный музыкальный жанр, разновидность рок-музыки, объединяющий элементы стилей блюз и рок.",
      },
    ],
  };

  const renderComponent = (props = {}) => {
    return render(
      <MemoryRouter>
        <Genres {...props} />
      </MemoryRouter>,
    );
  };

  beforeEach(() => {
    jest.clearAllMocks();
    GenreService.readGenres.mockResolvedValue({
      data: mockGenres,
    });
  });

  describe("loading and error states", () => {
    it("should render spinner while request is pending", () => {
      GenreService.readGenres.mockReturnValueOnce(new Promise(() => {}));
      renderComponent();
      expect(screen.getByTestId("genres-spinner")).toBeInTheDocument();
    });

    it("should render alert if error happened during request", async () => {
      GenreService.readGenres.mockRejectedValueOnce(new Error("Network error"));
      renderComponent();
      expect(await screen.findByTestId("genres-error")).toBeInTheDocument();
    });

    it("should not render spinner after successful load", async () => {
      renderComponent();
      await screen.findAllByTestId("genre-list-item");
      expect(screen.queryByTestId("genres-spinner")).not.toBeInTheDocument();
    });

    it("should not render error after successful load", async () => {
      renderComponent();
      await screen.findAllByTestId("genre-list-item");
      expect(screen.queryByTestId("genres-error")).not.toBeInTheDocument();
    });
  });

  describe("successful rendering", () => {
    it("should correctly render pagination components", async () => {
      renderComponent();
      expect(await screen.findAllByTestId("pagination")).toHaveLength(2);
    });

    it("should correctly render genre list items", async () => {
      renderComponent();
      expect(await screen.findAllByTestId("genre-list-item")).toHaveLength(2);
    });

    it("should render genre names", async () => {
      renderComponent();
      expect(await screen.findByText("Хард-рок")).toBeInTheDocument();
      expect(screen.getByText("Блюз-рок")).toBeInTheDocument();
    });

    it("should call readGenres with page 1 on mount", async () => {
      renderComponent();
      await screen.findAllByTestId("genre-list-item");
      expect(GenreService.readGenres).toHaveBeenCalledWith(1);
    });
  });
});
