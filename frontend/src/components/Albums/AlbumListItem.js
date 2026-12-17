import { formatDateTime } from "../../utils/date";
import React from "react";
import { Card, Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import "../Common/ContentListItem.css";

const AlbumListItem = ({ album }) => (
    <Card
        className="content-list-card album-list-card mb-3 mx-auto album-card"
        data-testid="album-list-item"
    >
        <Row className="g-0 align-items-stretch">
            <Col xs={12} md={4}>
                <Card.Img
                    src={album.cover}
                    alt={`${album.name} cover`}
                    className="album-list-cover"
                    data-testid="album-list-item-cover"
                />
            </Col>
            <Col xs={12} md={8}>
                <Card.Body className="album-list-body">
                    <Card.Title className="album-list-title">
                        <Link
                            to={`/albums/${album.id}/`}
                            className="text-decoration-none"
                            data-testid="album-list-item-title"
                        >
                            {album.name}
                        </Link>
                    </Card.Title>
                    <Card.Text className="album-list-meta">
                        <span className="album-list-label">Исполнители</span>
                        <span data-testid="album-list-item-artists">
                            {album.artists.map((artist, index) => (
                                <React.Fragment key={artist.id}>
                                    <Link
                                        to={`/artists/${artist.id}/`}
                                        className="text-decoration-none"
                                    >
                                        {artist.username}
                                    </Link>
                                    {index < album.artists.length - 1 && ", "}
                                </React.Fragment>
                            ))}
                        </span>
                    </Card.Text>
                    <Card.Text className="album-list-meta">
                        <span className="album-list-label">Выпущен</span>
                        <span data-testid="album-list-item-publication-date">
                            {formatDateTime(album.publication_date)}
                        </span>
                    </Card.Text>
                    <Card.Text className="album-list-meta">
                        <span className="album-list-label">Жанры</span>
                        <span data-testid="album-list-item-genres">
                            {album.genres.map((genre, index) => (
                                <React.Fragment key={genre.id}>
                                    <Link
                                        to={`/genres/${genre.id}/`}
                                        className="text-decoration-none"
                                    >
                                        {genre.name}
                                    </Link>
                                    {index < album.genres.length - 1 && ", "}
                                </React.Fragment>
                            ))}
                        </span>
                    </Card.Text>
                </Card.Body>
            </Col>
        </Row>
    </Card>
);

export default AlbumListItem;