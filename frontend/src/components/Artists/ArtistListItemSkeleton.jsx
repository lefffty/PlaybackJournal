import { Card } from "react-bootstrap";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import "../Common/ContentListItem.css";

const ArtistListItemSkeleton = () => {
  return (
    <Card
      className="content-list-card artist-list-card artist-card"
      data-testid="artist-list-item-skeleton"
      aria-hidden="true"
    >
      <div className="artist-list-cover-wrap">
        <Skeleton
          width="100%"
          height="100%"
          borderRadius={0}
          style={{ display: "block", height: "100%" }}
        />
      </div>
      <Card.Body className="artist-list-body">
        <Card.Title className="text-center artist-list-title">
          <Skeleton
            height={20}
            width="70%"
            borderRadius={8}
            style={{ margin: "0 auto" }}
          />
        </Card.Title>
      </Card.Body>
    </Card>
  );
};

export default ArtistListItemSkeleton;