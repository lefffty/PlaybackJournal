import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Card, Col, Row } from "react-bootstrap";
import Container from "react-bootstrap/Container";

import Review from "./Review";
import CommentForm from "./Forms/CommentForm";
import Comments from "./Comments";
import ReviewService from "../../services/ReviewService";


const ReviewDetail = (props) => {
    const [comments, setComments] = useState([]);
    const [review, setReview] = useState(null);
    const [error, setError] = useState('');
    const params = useParams();
    const token = localStorage.getItem('auth_token');
    const isAuthenticated = token && token !== '';
    const reviewId = params.reviewId;

    useEffect(
        () => {
            ReviewService.fetchComments(reviewId)
            .then(
                (response) => {
                    setComments(response.data);
                }
            )
            ReviewService.fetchReview(reviewId)
            .then(response => setReview(response.data))
            .catch(e => setError(e.toString()))
        },
        [reviewId]
    )

    const handleCommentAdded = () => {
        ReviewService.fetchComments(reviewId)
        .then(
            (response) => {
                setComments(response.data);
            }
        )
    }

    if (error){
        return (
            <div>
                Error: {error}
            </div>
        )
    }

    if (!review){
        return (
            <Container>
                Загрузка...
            </Container>
        )
    }

    return (
        <Container>
            <Review review={review}/>
            <Container className="d-flex justify-content-center">
                <Col md={8}>
                    <Row>
                        <Card
                            className="d-flex align-items-center mt-3 border-0"
                            style={{
                                backgroundColor: '#60b1e73a',
                                height: '30px',
                                alignContent: 'center',
                                alignItems: "start"
                            }}
                        >
                            <b>Комментарии ({comments.length})</b>
                        </Card>
                    </Row>
                    <Row>
                        <Comments comments={comments}/>
                    </Row>
                </Col>
            </Container>
            {isAuthenticated && (
                <>
                    <CommentForm reviewId={reviewId} onCommentAdded={handleCommentAdded}/>
                </>
            )}
        </Container>
    )
}

export default ReviewDetail;