import moment from "moment";
import React from "react";
import { Card, Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";


const AlbumListItem = ({album}) => {
    return (
        <Card
            className="w-75 mb-3 mx-auto border-0 album-card"
            style={{
                backgroundColor: '#f0f0f0b7'
            }}
            data-testid="album-list-item"
        >
            <Row className="g-0">
                <Col md={4}>
                <Card.Img
                    src={album.cover}
                    data-testid="album-list-item-cover"
                />
                </Col>
                <Col md={8}>
                    <Card.Body>
                        <Card.Title className="fs-2">
                            <Link to={`/albums/${album.id}/`} className="text-decoration-none" data-testid="album-list-item-title">
                                {album.name}
                            </Link>

                        </Card.Title>
                        <Card.Text className="fs-4">
                            <span className="text-muted fs-6">Авторы: </span>
                            <span data-testid="album-list-item-artists">
                                {album.artists.map(
                                    (artist, index) => (
                                        <React.Fragment>
                                            <Link to={`/artists/${artist.id}/`} className="text-decoration-none">
                                                {artist.username}
                                            </Link>
                                            {index < album.artists.length - 1 && ', '}
                                        </React.Fragment>
                                    )
                                )}
                            </span>
                        </Card.Text>
                        <Card.Text className="fs-4">
                            <span className="text-muted fs-6">Выпущен: </span>
                            <span data-testid="album-list-item-publication-date">
                                {moment(album.publication_date).format('Do MMMM YYYY')}
                            </span>
                        </Card.Text>
                        <Card.Text className="fs-4">
                            <span className="text-muted fs-6">Жанры: </span>
                            <span data-testid="album-list-item-genres">
                                {album.genres.map(
                                    (genre, index) => (
                                        <React.Fragment>
                                            <Link to={`/genres/${genre.id}/`} className="text-decoration-none">
                                                {genre.name}
                                            </Link>
                                            {index < album.genres.length - 1 && ', '}
                                        </React.Fragment>
                                    )
                                )}
                            </span>
                        </Card.Text>
                    </Card.Body>
                </Col>
            </Row>
        </Card>
    );
};

export default AlbumListItem;