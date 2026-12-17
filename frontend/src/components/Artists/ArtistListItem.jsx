import { Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import "../Common/ContentListItem.css";

const ArtistListItem = ({ artist }) => {
    const artistPath = `/artists/${artist.id}/`;

    return (
        <Card
            data-testid="artist-list-item"
            className="content-list-card artist-list-card artist-card"
        >
            <Link
                to={artistPath}
                className="artist-list-cover-link"
                tabIndex={-1}
                aria-hidden="true"
            >
                <div className="artist-list-cover-wrap">
                    <Card.Img
                        data-testid="artist-list-item-cover"
                        src={artist.avatar}
                        alt={`${artist.username} artist portrait`}
                        className="artist-list-cover"
                    />
                </div>
            </Link>
            <Card.Body className="artist-list-body">
                <Card.Title className="text-center artist-list-title">
                    <Link
                        to={artistPath}
                        className="text-decoration-none artist-list-name-link"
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