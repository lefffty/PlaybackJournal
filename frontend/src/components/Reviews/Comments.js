import { Card } from "react-bootstrap";
import { FaRegUser, FaCalendarAlt, FaCommentDots } from "react-icons/fa";
import moment from "moment";

import CommentReaction from "../Common/Reactions/Comment/Reaction";
import "./ReviewDetail.css";

const MEDIA_BASE_URL = "http://localhost:8000";

const Comments = ({ comments }) => {
    const token = localStorage.getItem("auth_token");
    const isAuthenticated = token && token !== "";

    if (!comments.length) {
        return (
            <div data-testid="comments-empty" className="comments-empty">
                <FaCommentDots className="comments-empty__icon" />
                <span>Комментариев пока нет</span>
            </div>
        );
    }

    return (
        <div data-testid="comments-list" className="comments-list">
            {comments.map((comment) => (
                <Card
                    key={comment.id}
                    className="comment-card"
                    data-testid={`comment-item-${comment.id}`}
                >
                    <Card.Body className="comment-card__body">
                        <div className="comment-card__header">
                            <img
                                src={`${MEDIA_BASE_URL}${comment.author.avatar}`}
                                alt={`Аватар ${comment.author.username}`}
                                data-testid={`comment-avatar-${comment.id}`}
                                className="comment-card__avatar"
                            />

                            <div className="comment-card__meta">
                                <div>
                                    <div className="comment-card__author">
                                        <FaRegUser
                                            className="comment-card__author-icon"
                                            aria-hidden="true"
                                        />
                                        <span
                                            data-testid={`comment-author-${comment.id}`}
                                        >
                                            {comment.author.username}
                                        </span>
                                    </div>
                                    <div
                                        className="comment-card__date"
                                        data-testid={`comment-date-${comment.id}`}
                                    >
                                        <FaCalendarAlt aria-hidden="true" />
                                        {moment(comment.created_at).format(
                                            "D MMMM YYYY [г.] HH:mm"
                                        )}
                                    </div>
                                </div>

                                {isAuthenticated && (
                                    <div className="comment-card__reaction">
                                        <CommentReaction
                                            commentId={comment.id}
                                            initialState={comment.reaction}
                                            plusCount={comment.plus_count}
                                            minusCount={comment.minus_count}
                                        />
                                    </div>
                                )}
                            </div>
                        </div>

                        <div
                            className="comment-card__text"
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