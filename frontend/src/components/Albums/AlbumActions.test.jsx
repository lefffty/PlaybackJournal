import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import AlbumActions from "./AlbumActions";

vi.mock("../Common/WishlistIcon/WishlistIcon", () => ({
  default: () => (
    <div data-testid="wishlist-icon">WishlistIcon mock</div>
  ),
}));

vi.mock("../Common/HeartIcon/HeartIcon", () => ({
  default: () => (
    <div data-testid="heart-icon">HeartIcon mock</div>
  ),
}));

vi.mock("../Common/Headphones/Headphones", () => ({
  default: () => (
    <div data-testid="headphones-icon">Headphones mock</div>
  ),
}));

describe("AlbumActions component", () => {
  const userAlbumData = {
    favourite: true,
    listened: false,
    wishlist: false,
  };
  const mockHandlers = {
    onWishlickClick: vi.fn(),
    onFavouriteClick: vi.fn(),
    onListenedClick: vi.fn(),
  };

  const renderComponent = (props = {}) => {
    return render(
      <MemoryRouter>
        <AlbumActions
          isAuthenticated={true}
          userAlbumData={userAlbumData}
          {...mockHandlers}
          {...props}
        />
      </MemoryRouter>,
    );
  };

  it("should render actions if user is authenticated", () => {
    renderComponent();

    const wishlistIcon = screen.getByTestId("wishlist-icon");
    expect(wishlistIcon).toBeInTheDocument();

    const heartIcon = screen.getByTestId("heart-icon");
    expect(heartIcon).toBeInTheDocument();

    const headphonesIcon = screen.getByTestId("headphones-icon");
    expect(headphonesIcon).toBeInTheDocument();
  });
  it("should not render actions if user is not authenticated", () => {
    renderComponent({ isAuthenticated: false });

    const wishlistIcon = screen.queryByTestId("wishlist-icon");
    expect(wishlistIcon).not.toBeInTheDocument();

    const heartIcon = screen.queryByTestId("heart-icon");
    expect(heartIcon).not.toBeInTheDocument();

    const headphonesIcon = screen.queryByTestId("headphones-icon");
    expect(headphonesIcon).not.toBeInTheDocument();
  });
});
