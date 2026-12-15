import { Card, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";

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
    return (
        <Card data-testid="playlist-header" className="mb-3 border-0">
            <Row className="g-0">
                <Col md={4} className="d-flex">
                    <Card.Img
                        data-testid="playlist-cover"
                        src={playlist.cover}
                    />
                </Col>
                <Col md={8}>
                    <Card.Body>
                        <Row className="mb-3">
                            <Col md={8}>
                                <Card.Title className="fs-1" data-testid="playlist-name">
                                    {playlist.name}
                                </Card.Title>
                                <Card.Text className="fs-3">
                                    <span className="text-muted fs-4">Автор: </span>
                                    <span className="fs-3" data-testid="playlist-author">
                                        <b>@{playlist.author.username}</b>
                                    </span>
                                </Card.Text>
                                <Card.Text className="fs-3">
                                    <span className="text-muted fs-4">Описание: </span>
                                    <span data-testid="playlist-description">
                                        {playlist.description}
                                    </span>
                                </Card.Text>
                                <Card.Text className="fs-3">
                                    <span className="text-muted fs-5">Средняя оценка: </span>
                                    <span data-testid="playlist-average-rating">
                                        {formatAverageRating(playlist.average_rating)} / 10.0
                                    </span>
                                </Card.Text>
                            </Col>
                            <Col md={3} className="d-flex justify-content-end">
                                {isAuthenticated && (
                                    <HeartIcon
                                        initialValue={userPlaylistData.favourite}
                                        onClick={onFavouriteClick}
                                    />
                                )}
                            </Col>
                        </Row>
                        <Row className="mb-3">
                            {canRate && (
                                <ScaleRating
                                    initialValue={userPlaylistData.rating}
                                    onRatingChange={onRatingChange}
                                />
                            )}
                        </Row>
                        {isOwner && (
                            <>
                                <Link
                                    to={`/playlists/${playlist.id}/edit/`}
                                    data-testid="playlist-edit-btn"
                                >
                                    <FaEdit size={26} title="Редактировать плейлист" />
                                </Link>
                                <span
                                    className="me-2 ms-4"
                                    style={{ cursor: "pointer" }}
                                    onClick={onDeleteClick}
                                    data-testid="playlist-delete-btn"
                                >
                                    <FaTrash size={26} title="Удалить плейлист" />
                                </span>
                            </>
                        )}
                    </Card.Body>
                </Col>
            </Row>
        </Card>
    );
};

export default PlaylistHeader;