import { Card, Row, Col } from "react-bootstrap";
import { FaInfoCircle } from "react-icons/fa";

import HeartIcon from "../Common/HeartIcon/HeartIcon";

const ArtistItem = ({
    artist,
    isAuthenticated,
    onFavouriteClick,
    userArtistData,
}) => {
    const descriptionText = artist.description?.trim();

    return (
        <Card data-testid="artist-header" className="artist-header">
            <Card.Body className="artist-header__body">
                <Row className="g-4 align-items-center">
                    <Col xs={12} md={4}>
                        <div className="artist-header__avatar-wrap">
                            <Card.Img
                                data-testid="artist-avatar"
                                src={artist.avatar}
                                className="artist-header__avatar"
                                alt={artist.username}
                            />
                        </div>
                    </Col>
                    <Col xs={12} md={8}>
                        <div className="artist-header__info">
                            <div className="artist-header__title-row">
                                <h1
                                    className="artist-header__title"
                                    data-testid="artist-name"
                                >
                                    {artist.username}
                                </h1>
                                {isAuthenticated && (
                                    <div className="artist-header__favourite">
                                        <HeartIcon
                                            initialValue={
                                                userArtistData.favourite
                                            }
                                            onClick={onFavouriteClick}
                                        />
                                    </div>
                                )}
                            </div>

                            {artist.description !== undefined && (
                                <div className="artist-header__meta">
                                    <div className="artist-meta-row">
                                        <FaInfoCircle className="artist-meta-row__icon" />
                                        <span className="artist-meta-row__label">
                                            О исполнителе
                                        </span>
                                        <span
                                            className={`artist-meta-row__value artist-description ${
                                                !descriptionText
                                                    ? "artist-description--empty"
                                                    : ""
                                            }`}
                                            data-testid="artist-description"
                                        >
                                            {descriptionText ||
                                                "Описания пока нет"}
                                        </span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </Col>
                </Row>
            </Card.Body>
        </Card>
    );
};

export default ArtistItem;