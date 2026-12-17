import { useState } from "react";
import { Alert, Button, Card, Form } from "react-bootstrap";
import { FaCommentDots } from "react-icons/fa";

import ReviewService from "../../../services/ReviewService";
import "../ReviewDetail.css";

const CommentForm = ({ reviewId, onCommentAdded }) => {
    const [validationError, setValidationError] = useState(false);
    const [apiError, setApiError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [commentData, setCommentData] = useState({
        review: reviewId,
        text: "",
    });

    const onSubmitClick = (e) => {
        e.preventDefault();
        setApiError("");

        if (!commentData.text.trim()) {
            setValidationError(true);
            return;
        }

        setSubmitting(true);
        ReviewService.createComment({
            review: reviewId,
            text: commentData.text,
        })
            .then(() => {
                setCommentData({ review: reviewId, text: "" });
                setValidationError(false);
                if (onCommentAdded) onCommentAdded();
            })
            .catch((err) => {
                setApiError(err.toString());
            })
            .finally(() => {
                setSubmitting(false);
            });
    };

    const onTextChange = (e) => {
        setCommentData({ ...commentData, text: e.target.value });
        if (validationError) setValidationError(false);
    };

    return (
        <div className="comment-form">
            <Card className="comment-form__card" data-testid="comment-form-card">
                <div className="comment-form__header">
                    <span className="comment-form__header-icon">
                        <FaCommentDots />
                    </span>
                    <h3 className="comment-form__header-title">
                        Оставить комментарий
                    </h3>
                </div>

                {apiError && (
                    <Alert
                        variant="danger"
                        data-testid="comment-form-api-error"
                        className="comment-form__api-error"
                        dismissible
                        onClose={() => setApiError("")}
                    >
                        {apiError}
                    </Alert>
                )}

                <Card.Body className="comment-form__body">
                    <Form className="comment-form">
                        <Form.Group>
                            <Form.Label
                                className="comment-form__label"
                                htmlFor="comment-textarea"
                            >
                                Текст комментария
                            </Form.Label>
                            <Form.Control
                                id="comment-textarea"
                                as="textarea"
                                rows={3}
                                value={commentData.text}
                                onChange={onTextChange}
                                isInvalid={validationError}
                                data-testid="comment-form-textarea"
                                placeholder="Напишите комментарий..."
                            />
                            <Form.Control.Feedback type="invalid">
                                Поле не может быть пустым
                            </Form.Control.Feedback>
                        </Form.Group>
                        <div className="comment-form__actions">
                            <Button
                                type="submit"
                                onClick={onSubmitClick}
                                disabled={submitting}
                                data-testid="comment-form-submit"
                                className="comment-form__submit"
                            >
                                Отправить
                            </Button>
                        </div>
                    </Form>
                </Card.Body>
            </Card>
        </div>
    );
};

export default CommentForm;