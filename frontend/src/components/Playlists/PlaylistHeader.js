import { Card, Row, Col } from "react-bootstrap";
import { FaUser, FaAlignLeft, FaStar, FaEdit, FaTrash } from "react-icons/fa";

import ScaleRating from "../Common/ScaleRating/ScaleRating";
import HeartIcon from "../Common/HeartIcon/HeartIcon";
import { formatAverageRating } from "../../utils/format";

const PlaylistHeader = ({
    playlist,
    isAuthenticated,
    isOwner,
    canRate,
    userPlaylistData,
    onFavouriteClick,
    onRatingChange,
    onDeleteClick,
}) => {
    const descriptionText = playlist.description?.trim();

    return (
        <Card data-testid="playlist-header" className="playlist-header">
            <Card.Body className="playlist-header__body">
                <Row className="g-4 align-items-stretch">
                    <Col xs={12} md={4}>
                        <div className="playlist-header__cover-wrap">
                            <Card.Img
                                data-testid="playlist-cover"
                                src={playlist.cover}
                                className="playlist-header__cover"
                                alt={playlist.name}
                            />
                        </div>
                    </Col>
                    <Col xs={12} md={8}>
                        <div className="playlist-header__info">
                            <div className="playlist-header__title-row">
                                <h1
                                    className="playlist-header__title"
                                    data-testid="playlist-name"
                                >
                                    {playlist.name}
                                </h1>
                                {isAuthenticated && (
                                    <div className="playlist-header__favourite">
                                        <HeartIcon
                                            initialValue={
                                                userPlaylistData.favourite
                                            }
                                            onClick={onFavouriteClick}
                                        />
                                    </div>
                                )}
                            </div>

                            <div className="playlist-header__meta">
                                <div className="playlist-meta-row">
                                    <FaUser className="playlist-meta-row__icon" />
                                    <span className="playlist-meta-row__label">
                                        Автор
                                    </span>
                                    <span
                                        className="playlist-meta-row__value"
                                        data-testid="playlist-author"
                                    >
                                        <span className="playlist-author-name">
                                            @{playlist.author.username}
                                        </span>
                                    </span>
                                </div>

                                <div className="playlist-meta-row">
                                    <FaAlignLeft className="playlist-meta-row__icon" />
                                    <span className="playlist-meta-row__label">
                                        Описание
                                    </span>
                                    <span
                                        className={`playlist-meta-row__value playlist-description ${
                                            !descriptionText
                                                ? "playlist-description--empty"
                                                : ""
                                        }`}
                                        data-testid="playlist-description"
                                    >
                                        {descriptionText || "Описания пока нет"}
                                    </span>
                                </div>

                                <div className="playlist-meta-row">
                                    <FaStar className="playlist-meta-row__icon" />
                                    <span className="playlist-meta-row__label">
                                        Средняя оценка
                                    </span>
                                    <span
                                        className="playlist-meta-row__value"
                                        data-testid="playlist-average-rating"
                                    >
                                        <span className="playlist-rating-stat">
                                            <span className="playlist-rating-stat__value">
                                                {formatAverageRating(
                                                    playlist.average_rating
                                                )}
                                            </span>
                                            <span className="playlist-rating-stat__divider">
                                                / 10.0
                                            </span>
                                        </span>
                                    </span>
                                </div>
                            </div>

                            {isOwner && (
                                <div className="playlist-actions">
                                    <a
                                        href={`/playlists/${playlist.id}/edit/`}
                                        className="playlist-action-btn"
                                        data-testid="playlist-edit-btn"
                                        title="Редактировать плейлист"
                                        onClick={(e) => e.preventDefault()}
                                    >
                                        <FaEdit />
                                    </a>
                                    <button
                                        type="button"
                                        className="playlist-action-btn playlist-action-btn--danger"
                                        onClick={onDeleteClick}
                                        data-testid="playlist-delete-btn"
                                        title="Удалить плейлист"
                                    >
                                        <FaTrash />
                                    </button>
                                </div>
                            )}

                            {canRate && (
                                <div className="playlist-user-rating">
                                    <div className="playlist-user-rating__label">
                                        Ваша оценка
                                    </div>
                                    <ScaleRating
                                        initialValue={userPlaylistData.rating}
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

export default PlaylistHeader;