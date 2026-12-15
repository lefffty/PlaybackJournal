import { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Card, Col, Row, Container, Alert, Spinner } from "react-bootstrap";

import Review from "./Review";
import CommentForm from "./Forms/CommentForm";
import Comments from "./Comments";
import ReviewService from "../../services/ReviewService";

const ReviewDetail = () => {
    const { reviewId } = useParams();
    const token = localStorage.getItem("auth_token");
    const isAuthenticated = token && token !== "";

    const [comments, setComments] = useState([]);
    const [review, setReview] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const fetchComments = useCallback(() => {
        return ReviewService.fetchComments(reviewId)
            .then((response) => setComments(response.data))
            .catch((e) => setError(e.toString()));
    }, [reviewId]);

    useEffect(() => {
        let ignore = false;
        setLoading(true);
        setError("");

        ReviewService.fetchComments(reviewId)
            .then((response) => {
                if (!ignore) setComments(response.data);
            })
            .catch((e) => {
                if (!ignore) setError(e.toString());
            });

        ReviewService.fetchReview(reviewId)
            .then((response) => {
                if (!ignore) setReview(response.data);
            })
            .catch((e) => {
                if (!ignore) setError(e.toString());
            })
            .finally(() => {
                if (!ignore) setLoading(false);
            });

        return () => {
            ignore = true;
        };
    }, [reviewId]);

    const handleCommentAdded = () => {
        fetchComments();
    };

    if (error) {
        return (
            <Alert data-testid="review-detail-error">
                <Alert.Heading>Error: {error}</Alert.Heading>
            </Alert>
        );
    }

    if (loading || !review) {
        return (
            <Container>
                <Spinner
                    data-testid="review-detail-spinner"
                    animation="grow"
                    variant="primary"
                />
            </Container>
        );
    }

    return (
        <Container data-testid="review-detail">
            <Review review={review} />
            <Container className="d-flex justify-content-center">
                <Col md={8}>
                    <Row>
                        <Card
                            className="d-flex align-items-center mt-3 border-0"
                            style={{
                                backgroundColor: "#60b1e73a",
                                height: "30px",
                                alignContent: "center",
                                alignItems: "start",
                            }}
                        >
                            <b data-testid="comments-count">
                                Комментарии ({comments.length})
                            </b>
                        </Card>
                    </Row>
                    <Row>
                        <Comments comments={comments} />
                    </Row>
                </Col>
            </Container>
            {isAuthenticated && (
                <CommentForm
                    reviewId={reviewId}
                    onCommentAdded={handleCommentAdded}
                />
            )}
        </Container>
    );
};

export default ReviewDetail;