import { beforeEach, describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom";
import { render, screen, within } from "@testing-library/react";

import Comments from "./Comments";

jest.mock("../Common/Reactions/Comment/Reaction", () => (props) => (
    <div
        data-testid="comment-reaction"
        data-comment-id={String(props.commentId)}
        data-initial-state={props.initialState}
        data-plus-count={String(props.plusCount)}
        data-minus-count={String(props.minusCount)}
    >
        reaction
    </div>
));

describe("Comments component", () => {
    const mockComments = [
        {
            id: 1,
            text: "First comment text",
            author: { avatar: "/media/user_avatars/user1.jpg", username: "user1" },
            reaction: "plus",
            plus_count: 5,
            minus_count: 0,
            created_at: "2023-10-15T12:00:00Z",
        },
        {
            id: 2,
            text: "Second comment text",
            author: { avatar: "/media/user_avatars/user2.jpg", username: "user2" },
            reaction: "",
            plus_count: 0,
            minus_count: 2,
            created_at: "2023-10-16T12:30:00Z",
        },
    ];

    const renderComponent = (props = {}) =>
        render(<Comments comments={mockComments} {...props} />);

    beforeEach(() => {
        localStorage.clear();
    });

    describe("empty state", () => {
        it("should render empty message when there are no comments", () => {
            renderComponent({ comments: [] });
            expect(screen.getByTestId("comments-empty")).toBeInTheDocument();
            expect(screen.queryByTestId("comments-list")).not.toBeInTheDocument();
        });

        it("should not render any comment items when empty", () => {
            renderComponent({ comments: [] });
            expect(screen.queryAllByTestId(/^comment-item-/)).toHaveLength(0);
        });
    });

    describe("content", () => {
        it("should render comments list container", () => {
            renderComponent();
            expect(screen.getByTestId("comments-list")).toBeInTheDocument();
        });

        it("should render one item per comment", () => {
            renderComponent();
            expect(screen.getAllByTestId(/^comment-item-/)).toHaveLength(2);
        });

        it("should render comment texts", () => {
            renderComponent();
            expect(screen.getByText("First comment text")).toBeInTheDocument();
            expect(screen.getByText("Second comment text")).toBeInTheDocument();
        });

        it("should render comment authors", () => {
            renderComponent();
            expect(screen.getByTestId("comment-author-1")).toHaveTextContent("user1");
            expect(screen.getByTestId("comment-author-2")).toHaveTextContent("user2");
        });

        it("should render comment dates", () => {
            renderComponent();
            expect(screen.getByTestId("comment-date-1")).toHaveTextContent(
                /15 October 2023 г\./
            );
            expect(screen.getByTestId("comment-date-2")).toHaveTextContent(
                /16 October 2023 г\./
            );
        });

        it("should render avatar with correct src and alt", () => {
            renderComponent();
            const avatar = screen.getByTestId("comment-avatar-1");
            expect(avatar).toHaveAttribute(
                "src",
                "http://localhost:8000/media/user_avatars/user1.jpg"
            );
            expect(avatar).toHaveAttribute("alt", "Аватар user1");
        });

        it("should render different avatars for different comments", () => {
            renderComponent();
            expect(screen.getByTestId("comment-avatar-1")).toHaveAttribute(
                "src",
                "http://localhost:8000/media/user_avatars/user1.jpg"
            );
            expect(screen.getByTestId("comment-avatar-2")).toHaveAttribute(
                "src",
                "http://localhost:8000/media/user_avatars/user2.jpg"
            );
        });
    });

    describe("order", () => {
        it("should render comments in the given order", () => {
            renderComponent();
            const items = screen.getAllByTestId(/^comment-item-/);
            expect(within(items[0]).getByText("First comment text")).toBeInTheDocument();
            expect(within(items[1]).getByText("Second comment text")).toBeInTheDocument();
        });
    });

    describe("comment reactions visibility", () => {
        it("should not render reactions when not authenticated", () => {
            renderComponent();
            expect(screen.queryByTestId("comment-reaction")).not.toBeInTheDocument();
        });

        it("should render one reaction per comment when authenticated", () => {
            localStorage.setItem("auth_token", "token");
            renderComponent();
            expect(screen.getAllByTestId("comment-reaction")).toHaveLength(2);
        });

        it("should pass correct props to CommentReaction", () => {
            localStorage.setItem("auth_token", "token");
            renderComponent();
            const reactions = screen.getAllByTestId("comment-reaction");

            expect(reactions[0]).toHaveAttribute("data-comment-id", "1");
            expect(reactions[0]).toHaveAttribute("data-initial-state", "plus");
            expect(reactions[0]).toHaveAttribute("data-plus-count", "5");
            expect(reactions[0]).toHaveAttribute("data-minus-count", "0");

            expect(reactions[1]).toHaveAttribute("data-comment-id", "2");
            expect(reactions[1]).toHaveAttribute("data-initial-state", "");
            expect(reactions[1]).toHaveAttribute("data-plus-count", "0");
            expect(reactions[1]).toHaveAttribute("data-minus-count", "2");
        });

        it("should render reactions inside the corresponding comment item", () => {
            localStorage.setItem("auth_token", "token");
            renderComponent();
            const item1 = screen.getByTestId("comment-item-1");
            expect(within(item1).getByTestId("comment-reaction")).toBeInTheDocument();
        });
    });
});