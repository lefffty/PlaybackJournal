import { Card, Col, Row } from "react-bootstrap";
import Skeleton from "react-loading-skeleton";
import "../Common/ContentListItem.css";

const PlaylistListItemSkeleton = () => {
  return (
    <Card
      className="content-list-card playlist-list-card mb-3 mx-auto playlist-card"
      data-testid="playlist-list-item"
    >
      <Row className="g-0 align-items-stretch">
        <Col xs={12} md={4}>
          <Skeleton />
        </Col>
        <Col xs={12} md={8}>
          <Card.Body className="playlist-list-body">
            <Card.Title
              className="playlist-list-title"
              data-testid="playlist-list-item-name"
            >
              <Skeleton />
            </Card.Title>
            <Card.Text className="playlist-list-meta">
              <Skeleton />
            </Card.Text>
            <Card.Text className="playlist-list-meta">
              <Skeleton />
            </Card.Text>
          </Card.Body>
        </Col>
      </Row>
    </Card>
  );
};

export default PlaylistListItemSkeleton;
