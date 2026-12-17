import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Navigation from "./Navigation";

function renderNavigation(props = {}) {
  return render(
    <MemoryRouter>
      <Navigation {...props} />
    </MemoryRouter>,
  );
}

test("opens the navigation drawer and closes it after selecting a page", async () => {
  renderNavigation();

  const toggle = screen.getByRole("button", { name: "Open navigation" });
  fireEvent.click(toggle);

  expect(
    await screen.findByRole("navigation", { name: "Main navigation" }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: "Close navigation" }),
  ).toHaveFocus();

  fireEvent.click(screen.getByRole("link", { name: /Playlists/ }));

  await waitFor(() => expect(toggle).toHaveAttribute("aria-expanded", "false"));
});

test("closes the navigation drawer with Escape", async () => {
  renderNavigation();
  const toggle = screen.getByRole("button", { name: "Open navigation" });
  fireEvent.click(toggle);

  expect(
    await screen.findByRole("navigation", { name: "Main navigation" }),
  ).toBeInTheDocument();

  fireEvent.keyDown(document, { key: "Escape" });

  await waitFor(() => expect(toggle).toHaveAttribute("aria-expanded", "false"));
});

test("shows account links for signed-in and signed-out users", async () => {
  const { rerender } = renderNavigation();
  fireEvent.click(screen.getByRole("button", { name: "Open navigation" }));

  expect(
    await screen.findByRole("link", { name: /Login/ }),
  ).toBeInTheDocument();

  rerender(
    <MemoryRouter>
      <Navigation user={{ username: "listener" }} logout={vi.fn()} />
    </MemoryRouter>,
  );

  expect(
    await screen.findByRole("link", { name: /Profile/ }),
  ).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /Logout/ })).toBeInTheDocument();
});
