import { Card, Col, Row } from "react-bootstrap"
import { Link } from "react-router-dom"
import React from "react";

import HeartIcon from "../Common/HeartIcon/HeartIcon";


const ArtistItem = ({artist, isAuthenticated, userArtistData, onFavouriteClick}) => {
    return (
        <Card data-testid="artist-item" className="mb-3 border-0">
            <Row className="g-0">
                <Col md={4}>
                    <Card.Img
                        src={artist.avatar}
                        data-testid="artist-item-avatar"
                    />
                </Col>
                <Col md={8}>
                    <Card.Body>
                        <Row>
                            <Col md={11} className="mb-3">
                                <Card.Title data-testid="artist-item-username" className="fs-1">
                                    {artist.username}
                                </Card.Title>
                                <Card.Text data-testid="artist-item-description">
                                    {artist.description}
                                </Card.Text>
                                <Card.Text className="fs-4">
                                    <span><b>Жанры</b>: </span>
                                    <span>
                                        {artist.genres.map(
                                            (genre, index) => (
                                                <React.Fragment>
                                                    <Link to={`/genres/${genre.id}/`} data-testid="artist-item-genre" className="text-decoration-none">
                                                        {genre.name}
                                                    </Link>
                                                    {index < artist.genres.length - 1 && ', '}
                                                </React.Fragment>
                                            )
                                        )}
                                    </span>
                                </Card.Text>
                            </Col>
                            <Col md={1}>
                                <Row>
                                    {isAuthenticated && (                                            
                                        <>
                                            <HeartIcon
                                                initialValue={userArtistData.favourite}
                                                onClick={onFavouriteClick}
                                            />
                                        </>
                                    )}
                                </Row>
                            </Col>
                        </Row>
                    </Card.Body>
                </Col>
            </Row>
        </Card>
    )
};

export default ArtistItem;