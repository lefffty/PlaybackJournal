import { Row, Col } from "react-bootstrap";

import Review from "../Reviews/Review";
import ReviewsStats from "../Statistics/Reviews/ReviewsStats";

const AlbumReviews = ({ id, isStatistics, reviewsStatistics, reviews }) => {
    if (!isStatistics) {
        return null;
    }

    return (
        <section className="album-reviews-section" data-testid="album-reviews">
            <h2 className="album-reviews-heading" data-testid="reviews-title">
                Рецензии слушателей
                <span className="album-reviews-heading__count">
                    {reviewsStatistics.total}
                </span>
            </h2>
            <Row className="g-4">
                <Col md={8}>
                    {reviews.map((review) => (
                        <Review
                            key={review.id}
                            review={review}
                            albumId={id}
                        />
                    ))}
                </Col>
                <Col md={4}>
                    <div className="statistics-block">
                        <ReviewsStats stats={reviewsStatistics} />
                    </div>
                </Col>
            </Row>
        </section>
    );
};

export default AlbumReviews;