import { describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import ProfileLinksGroup from "./ProfileLinksGroup";

describe("ProfileLinksGroup component", () => {
  const mockProps = {
    groupHeader: "Альбомы",
    cardsTexts: ["Любимые", "Оценки"],
    links: ["/profile/favourite/albums", "/profile/rated/albums"],
    mds: [3, 2],
  };

  const renderComponent = (props = {}) =>
    render(
      <MemoryRouter>
        <ProfileLinksGroup {...mockProps} {...props} />
      </MemoryRouter>,
    );

  describe("rendering", () => {
    it("should render container", () => {
      renderComponent();
      expect(screen.getByTestId("profile-links-group")).toBeInTheDocument();
    });

    it("should render group header", () => {
      renderComponent();
      expect(
        screen.getByTestId("profile-links-group-header"),
      ).toHaveTextContent("Альбомы");
    });

    it("should render one link per links array item", () => {
      renderComponent();
      expect(screen.getAllByTestId(/^profile-list-link-/)).toHaveLength(4);
    });

    it("should render cardsTexts in order", () => {
      renderComponent();
      expect(screen.getByText("Любимые")).toBeInTheDocument();
      expect(screen.getByText("Оценки")).toBeInTheDocument();
    });

    it("should render nothing but header when links is empty", () => {
      renderComponent({ cardsTexts: [], links: [], mds: [] });
      expect(
        screen.getByTestId("profile-links-group-header"),
      ).toBeInTheDocument();
      expect(screen.queryAllByTestId(/^profile-list-link-/)).toHaveLength(0);
    });
  });

  describe("props pass-through", () => {
    it("should pass correct link to each ProfileListLink", () => {
      renderComponent();
      expect(screen.getByTestId("profile-list-link-Любимые")).toHaveAttribute(
        "href",
        "/profile/favourite/albums",
      );
      expect(screen.getByTestId("profile-list-link-Оценки")).toHaveAttribute(
        "href",
        "/profile/rated/albums",
      );
    });

    it("should pass correct md to each ProfileListLink", () => {
      renderComponent();
      expect(screen.getByTestId("profile-list-link-col-Любимые")).toHaveClass(
        "col-md-3",
      );
      expect(screen.getByTestId("profile-list-link-col-Оценки")).toHaveClass(
        "col-md-2",
      );
    });

    it("should match cardsTexts and links by index", () => {
      renderComponent({
        groupHeader: "Плейлисты",
        cardsTexts: ["Любимые", "Оценки"],
        links: ["/a", "/b"],
        mds: [4, 5],
      });
      expect(screen.getByTestId("profile-list-link-Любимые")).toHaveAttribute(
        "href",
        "/a",
      );
      expect(screen.getByTestId("profile-list-link-Оценки")).toHaveAttribute(
        "href",
        "/b",
      );
    });
  });

  describe("edge cases", () => {
    it("should not crash when links has more items than mds", () => {
      renderComponent({
        links: ["/a", "/b", "/c"],
        cardsTexts: ["A", "B", "C"],
        mds: [3],
      });
      expect(screen.getAllByTestId(/^profile-list-link-/)).toHaveLength(6);
    });
  });
});
