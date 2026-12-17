import { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Alert, Container, Spinner } from "react-bootstrap";
import { FaCommentDots } from "react-icons/fa";

import Review from "./Review";
import CommentForm from "./Forms/CommentForm";
import Comments from "./Comments";
import ReviewService from "../../services/ReviewService";
import "./ReviewDetail.css";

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
        <Container data-testid="review-detail" className="review-detail-page">
            <div className="review-detail__review">
                <Review review={review} />
            </div>

            <section className="review-detail__comments-section">
                <header className="review-detail__comments-header">
                    <span className="review-detail__comments-icon">
                        <FaCommentDots />
                    </span>
                    <h2 className="review-detail__comments-title">
                        <span data-testid="comments-count">
                            Комментарии ({comments.length})
                        </span>
                    </h2>
                </header>
                <Comments comments={comments} />
            </section>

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