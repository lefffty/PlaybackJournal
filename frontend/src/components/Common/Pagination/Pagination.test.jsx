import { fireEvent, render, screen } from "@testing-library/react";
import Pagination from "./Pagination";

const createProps = () => ({
  minPage: 1,
  maxPage: 8,
  currentPage: 3,
  previousPage: "/?page=2",
  nextPage: "/?page=4",
  onFirstPageClick: vi.fn(),
  onPreviousPageClick: vi.fn(),
  onNextPageClick: vi.fn(),
  onLastPageClick: vi.fn(),
});

test("renders the current page and invokes each available page action", () => {
  const props = createProps();
  render(<Pagination {...props} />);

  expect(
    screen.getByRole("navigation", { name: "Pagination" }),
  ).toBeInTheDocument();
  expect(screen.getByText("3")).toHaveAttribute("aria-label", "Page 3");

  fireEvent.click(screen.getByRole("button", { name: "Go to first page" }));
  fireEvent.click(screen.getByRole("button", { name: "Go to page 2" }));
  fireEvent.click(screen.getByRole("button", { name: "Go to page 4" }));
  fireEvent.click(screen.getByRole("button", { name: "Go to last page" }));

  expect(props.onFirstPageClick).toHaveBeenCalledTimes(1);
  expect(props.onPreviousPageClick).toHaveBeenCalledTimes(1);
  expect(props.onNextPageClick).toHaveBeenCalledTimes(1);
  expect(props.onLastPageClick).toHaveBeenCalledTimes(1);
});

test("only shows page actions that are available at the first page", () => {
  render(
    <Pagination
      {...createProps()}
      currentPage={1}
      previousPage={null}
      maxPage={2}
    />,
  );

  expect(screen.queryByRole("button", { name: "Go to first page" })).toBeNull();
  expect(screen.queryByRole("button", { name: "Go to page 0" })).toBeNull();
  expect(
    screen.getByRole("button", { name: "Go to page 2" }),
  ).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: "Go to last page" })).toBeNull();
});
