import { Card } from "react-bootstrap";
import { Link } from "react-router-dom";

const ArtistListItem = ({ artist }) => {
  return (
    <Card
      data-testid="artist-list-item"
      style={{ maxWidth: "50%", maxHeight: "100%" }}
      className="mx-auto border-0 artist-card"
    >
      <Link to={`/artists/${artist.id}/`}>
        <Card.Img
          data-testid="artist-list-item-cover"
          src={artist.avatar}
          className="img-fluid"
          style={{
            maxHeight: "50%",
            maxWidth: "100%",
          }}
        />
      </Link>
      <Card.Body>
        <Card.Title className="text-center">
          <Link
            to={`/artists/${artist.id}/`}
            className="text-decoration-none"
            data-testid="artist-list-item-title"
          >
            {artist.username}
          </Link>
        </Card.Title>
      </Card.Body>
    </Card>
  );
};

export default ArtistListItem;