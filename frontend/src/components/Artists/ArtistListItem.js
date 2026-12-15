import { Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import "../Common/ContentListItem.css";

const ArtistListItem = ({ artist }) => {
  return (
    <Card
      data-testid="artist-list-item"
      className="content-list-card artist-list-card artist-card"
    >
      <Link to={`/artists/${artist.id}/`}>
        <Card.Img
          data-testid="artist-list-item-cover"
          src={artist.avatar}
          alt={`${artist.username} artist portrait`}
          className="img-fluid artist-list-cover"
        />
      </Link>
      <Card.Body>
        <Card.Title className="text-center artist-list-title">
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