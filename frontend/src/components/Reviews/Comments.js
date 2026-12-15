import { Card } from "react-bootstrap";
import { FaRegUser } from "react-icons/fa";
import moment from "moment";

import CommentReaction from "../Common/Reactions/Comment/Reaction";

const MEDIA_BASE_URL = "http://localhost:8000";

const Comments = ({ comments }) => {
    const token = localStorage.getItem("auth_token");
    const isAuthenticated = token && token !== "";

    if (!comments.length) {
        return (
            <div data-testid="comments-empty" className="text-muted ms-3">
                Комментариев пока нет
            </div>
        );
    }

    return (
        <div data-testid="comments-list">
            {comments.map((comment) => (
                <Card
                    key={comment.id}
                    className="mb-3 border-0"
                    data-testid={`comment-item-${comment.id}`}
                >
                    <Card.Body>
                        <div className="d-flex">
                            <div style={{ flexShrink: 0, marginRight: "15px" }}>
                                <img
                                    src={`${MEDIA_BASE_URL}${comment.author.avatar}`}
                                    alt={`Аватар ${comment.author.username}`}
                                    data-testid={`comment-avatar-${comment.id}`}
                                    style={{
                                        width: "75px",
                                        height: "75px",
                                        objectFit: "cover",
                                    }}
                                />
                            </div>

                            <div
                                style={{
                                    flex: 1,
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                }}
                            >
                                <div>
                                    <FaRegUser className="me-2" aria-hidden="true" />
                                    <span data-testid={`comment-author-${comment.id}`}>
                                        <b>{comment.author.username}</b>
                                    </span>
                                    <div
                                        className="text-muted small"
                                        data-testid={`comment-date-${comment.id}`}
                                    >
                                        {moment(comment.created_at).format(
                                            "D MMMM YYYY [г.] HH:mm"
                                        )}
                                    </div>
                                </div>
                                {isAuthenticated && (
                                    <CommentReaction
                                        commentId={comment.id}
                                        initialState={comment.reaction}
                                        plusCount={comment.plus_count}
                                        minusCount={comment.minus_count}
                                    />
                                )}
                            </div>
                        </div>

                        <div
                            style={{ marginLeft: "90px", marginTop: "10px" }}
                            data-testid={`comment-text-${comment.id}`}
                        >
                            {comment.text}
                        </div>
                    </Card.Body>
                </Card>
            ))}
        </div>
    );
};

export default Comments;