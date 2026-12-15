import { Card, Row, Col } from "react-bootstrap";

import Review from "../Reviews/Review";
import ReviewsStats from "../Statistics/Reviews/ReviewsStats";

const AlbumReviews = ({ id, isStatistics, reviewsStatistics, reviews }) => {
    if (!isStatistics) {
        return null;
    }

    return (
        <Card data-testid="album-reviews" className="album-detail-section mb-4">
            <Card.Body>
                <Card.Title data-testid="reviews-title" className="album-section-title">
                    Рецензии слушателей
                </Card.Title>
                <Row className="g-3">
                    <Col md={8}>
                        {reviews.map((review) => (
                            <Review
                                key={review.id}
                                review={review}
                                albumId={id}
                            />
                        ))}
                    </Col>
                    <Col md={4} className="statistics-block">
                        <ReviewsStats stats={reviewsStatistics} />
                    </Col>
                </Row>
            </Card.Body>
        </Card>
    );
};

export default AlbumReviews;