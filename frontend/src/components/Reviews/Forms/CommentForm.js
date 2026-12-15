import { useState } from "react";
import Container from "react-bootstrap/Container";
import { Alert, Button, Card, Form } from "react-bootstrap";

import ReviewService from "../../../services/ReviewService";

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
        <Container>
            <Card
                className="border-0 mx-auto"
                style={{ maxWidth: "500px" }}
                data-testid="comment-form-card"
            >
                <Card.Body>
                    <Form>
                        {apiError && (
                            <Alert
                                variant="danger"
                                data-testid="comment-form-api-error"
                            >
                                {apiError}
                            </Alert>
                        )}
                        <Form.Group>
                            <Form.Label className="mb-2">
                                Текст комментария
                            </Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={2}
                                value={commentData.text}
                                onChange={onTextChange}
                                className="mb-2"
                                isInvalid={validationError}
                                data-testid="comment-form-textarea"
                            />
                            <Form.Control.Feedback type="invalid">
                                Поле не может быть пустым
                            </Form.Control.Feedback>
                        </Form.Group>
                        <Button
                            type="submit"
                            onClick={onSubmitClick}
                            variant="light"
                            disabled={submitting}
                            data-testid="comment-form-submit"
                        >
                            Отправить
                        </Button>
                    </Form>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default CommentForm;