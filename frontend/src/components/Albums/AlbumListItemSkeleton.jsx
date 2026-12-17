import { Card, Col, Row } from "react-bootstrap";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import "../Common/ContentListItem.css";

const AlbumListItemSkeleton = () => (
    <Card
        className="content-list-card album-list-card mb-3 mx-auto album-card"
        data-testid="album-list-item-skeleton"
        aria-hidden="true"
    >
        <Row className="g-0 align-items-stretch">
            <Col xs={12} md={4}>
                <div className="album-list-cover-skeleton">
                    <Skeleton height="100%" width="100%" borderRadius={0} />
                </div>
            </Col>
            <Col xs={12} md={8}>
                <Card.Body className="album-list-body">
                    <Card.Title className="album-list-title">
                        <Skeleton width="60%" height={28} borderRadius={8} />
                    </Card.Title>

                    <Card.Text className="album-list-meta">
                        <Skeleton
                            inline
                            width={90}
                            height={12}
                            style={{ marginRight: "0.4rem" }}
                        />
                        <Skeleton inline width={160} height={14} />
                    </Card.Text>

                    <Card.Text className="album-list-meta">
                        <Skeleton
                            inline
                            width={75}
                            height={12}
                            style={{ marginRight: "0.4rem" }}
                        />
                        <Skeleton inline width={120} height={14} />
                    </Card.Text>

                    <Card.Text className="album-list-meta">
                        <Skeleton
                            inline
                            width={60}
                            height={12}
                            style={{ marginRight: "0.4rem" }}
                        />
                        <Skeleton inline width={180} height={14} />
                    </Card.Text>
                </Card.Body>
            </Col>
        </Row>
    </Card>
);

export default AlbumListItemSkeleton;