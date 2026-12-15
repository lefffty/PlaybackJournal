import { Fragment } from "react";
import { Card, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import moment from "moment";

const MEDIA_BASE_URL = "http://localhost:8000";

const UserListItem = ({ item, entity, config }) => {
    const {
        itemKey,
        nameKey,
        imageKey,
        alignText,
        imageBorderRadius,
        showYear,
        showArtists,
    } = config;

    const linkPath = `/${itemKey}s/${entity.id}/`;
    const imageSrc = `${MEDIA_BASE_URL}${entity[imageKey]}`;

    return (
        <Col
            className="p-0 flex-shrink-0 flex-grow-0"
            data-testid="user-list-item"
        >
            <div style={{ position: "relative", width: "240px", height: "240px" }}>
                <Link to={linkPath}>
                    <Card.Img
                        data-testid="user-list-item-image"
                        src={imageSrc}
                        style={{
                            borderRadius: imageBorderRadius,
                            width: "240px",
                            height: "240px",
                            objectFit: "cover",
                        }}
                        className="album-cover"
                    />
                </Link>
                {"rating" in item && (
                    <div
                        data-testid="user-list-item-rating"
                        style={{
                            position: "absolute",
                            top: "10px",
                            right: "10px",
                            width: "40px",
                            height: "40px",
                            borderRadius: "50%",
                            backgroundColor: "#f5efe0",
                            color: "#000",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontWeight: "bold",
                            fontSize: "1.2rem",
                            boxShadow: "0 2px 4px rgba(0,0,0,0.3)",
                            zIndex: 10,
                        }}
                    >
                        {item.rating}
                    </div>
                )}
            </div>
            <Link
                to={linkPath}
                className="text-decoration-none fs-4 d-block"
                style={{ color: "black", width: "240px" }}
            >
                <Card.Text
                    className="album-title"
                    style={{ textAlign: alignText }}
                    data-testid="user-list-item-name"
                >
                    {entity[nameKey]}
                </Card.Text>
            </Link>
            {showArtists && Array.isArray(entity.artists) && (
                <span data-testid="user-list-item-artists">
                    {entity.artists.map((artist, index) => (
                        <Fragment key={artist.id}>
                            <Link
                                to={`/artists/${artist.id}/`}
                                className="text-muted text-decoration-none"
                            >
                                {artist.username}
                            </Link>
                            {index < entity.artists.length - 1 && ", "}
                        </Fragment>
                    ))}
                </span>
            )}
            {showYear && entity.publication_date && (
                <div data-testid="user-list-item-year">
                    {moment(entity.publication_date).format("YYYY")}
                </div>
            )}
        </Col>
    );
};

export default UserListItem;