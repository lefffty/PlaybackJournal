import { Card } from "react-bootstrap";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import "../Common/ContentListItem.css";

const GenreListItemSkeleton = () => {
    return (
        <Card
            data-testid="genre-list-item-skeleton"
            className="content-list-card genre-list-card mb-3 mx-auto genre-card"
            aria-hidden="true"
        >
            <Card.Body className="p-4 p-md-5">
                <Card.Title className="genre-list-title">
                    <Skeleton width="45%" height={24} />
                </Card.Title>
                <Card.Text className="genre-list-description">
                    <Skeleton count={2} />
                </Card.Text>
            </Card.Body>
        </Card>
    );
};

export default GenreListItemSkeleton;