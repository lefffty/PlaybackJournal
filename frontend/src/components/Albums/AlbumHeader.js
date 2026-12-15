import React from "react";
import { Card, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import moment from "moment";
import {
    FaUser,
    FaTags,
    FaCalendarAlt,
    FaStar,
} from "react-icons/fa";

import ScaleRating from "../Common/ScaleRating/ScaleRating";
import AlbumActions from "./AlbumActions";

const AlbumHeader = ({
    isAuthenticated,
    album,
    userAlbumData,
    onWishlistClick,
    onFavouriteClick,
    onListenedClick,
    onRatingChange,
}) => {
    const averageRating =
        album.average_rating !== "-"
            ? Intl.NumberFormat("en", { maximumFractionDigits: 2 }).format(
                  album.average_rating
              )
            : "-";

    return (
        <Card data-testid="album-header" className="album-header">
            <Card.Body className="album-header__body">
                <Row className="g-4 align-items-stretch">
                    <Col xs={12} md={4}>
                        <div className="album-header__cover-wrap">
                            <Card.Img
                                data-testid="album-cover"
                                src={album.cover}
                                className="album-header__cover"
                                alt={album.name}
                            />
                        </div>
                    </Col>
                    <Col xs={12} md={8}>
                        <div className="album-header__info">
                            <h1 className="album-header__title">{album.name}</h1>

                            <div className="album-header__meta">
                                <div className="album-meta-row">
                                    <FaUser className="album-meta-row__icon" />
                                    <span className="album-meta-row__label">
                                        Исполнители
                                    </span>
                                    <span>
                                        {album.artists.map((artist, index) => (
                                            <React.Fragment key={artist.id}>
                                                <Link
                                                    className="album-link"
                                                    to={`/artists/${artist.id}/`}
                                                >
                                                    {artist.username}
                                                </Link>
                                                {index < album.artists.length - 1 &&
                                                    ", "}
                                            </React.Fragment>
                                        ))}
                                    </span>
                                </div>

                                <div className="album-meta-row">
                                    <FaTags className="album-meta-row__icon" />
                                    <span className="album-meta-row__label">Жанры</span>
                                    <span className="album-genre-chips">
                                        {album.genres.map((genre) => (
                                            <Link
                                                key={genre.id}
                                                to={`/genres/${genre.id}/`}
                                                className="album-genre-chip"
                                            >
                                                {genre.name}
                                            </Link>
                                        ))}
                                    </span>
                                </div>

                                <div className="album-meta-row">
                                    <FaCalendarAlt className="album-meta-row__icon" />
                                    <span className="album-meta-row__label">
                                        Выпущен
                                    </span>
                                    <span>
                                        {moment(album.publication_date).format(
                                            "D MMMM YYYY"
                                        )}
                                    </span>
                                </div>

                                <div className="album-meta-row">
                                    <FaStar className="album-meta-row__icon" />
                                    <span className="album-meta-row__label">
                                        Средняя оценка
                                    </span>
                                    <span className="album-rating-stat">
                                        <span className="album-rating-stat__value">
                                            {averageRating}
                                        </span>
                                        <span className="album-rating-stat__divider">
                                            / 10.0
                                        </span>
                                    </span>
                                </div>
                            </div>

                            {isAuthenticated && (
                                <div className="album-actions">
                                    <AlbumActions
                                        isAuthenticated={isAuthenticated}
                                        onListenedClick={onListenedClick}
                                        onFavouriteClick={onFavouriteClick}
                                        onWishlistClick={onWishlistClick}
                                        userAlbumData={userAlbumData}
                                    />
                                </div>
                            )}

                            {isAuthenticated && (
                                <div className="album-user-rating">
                                    <div className="album-user-rating__label">
                                        Ваша оценка
                                    </div>
                                    <ScaleRating
                                        initialValue={userAlbumData.rating}
                                        totalStars={10}
                                        onRatingChange={onRatingChange}
                                    />
                                </div>
                            )}
                        </div>
                    </Col>
                </Row>
            </Card.Body>
        </Card>
    );
};

export default AlbumHeader;