import { Fragment } from "react";
import { Link } from "react-router-dom";
import { formatYear } from "../../../utils/date";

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
        <div className="user-list-item" data-testid="user-list-item">
            <div className="user-list-item__cover-wrap">
                <Link to={linkPath} className="user-list-item__cover-link">
                    <img
                        data-testid="user-list-item-image"
                        src={imageSrc}
                        alt={entity[nameKey]}
                        className="user-list-item__image"
                        style={{ borderRadius: imageBorderRadius }}
                    />
                </Link>
                {"rating" in item && (
                    <div
                        className="user-list-item__rating"
                        data-testid="user-list-item-rating"
                    >
                        {item.rating}
                    </div>
                )}
            </div>

            <div
                className="user-list-item__body"
                style={{ textAlign: alignText }}
            >
                <Link to={linkPath} className="user-list-item__name-link">
                    <span
                        className="user-list-item__name"
                        data-testid="user-list-item-name"
                    >
                        {entity[nameKey]}
                    </span>
                </Link>

                {showArtists && Array.isArray(entity.artists) && (
                    <div
                        className="user-list-item__artists"
                        data-testid="user-list-item-artists"
                    >
                        {entity.artists.map((artist, index) => (
                            <Fragment key={artist.id}>
                                <Link
                                    to={`/artists/${artist.id}/`}
                                    className="user-list-item__artist-link"
                                >
                                    {artist.username}
                                </Link>
                                {index < entity.artists.length - 1 && ", "}
                            </Fragment>
                        ))}
                    </div>
                )}

                {showYear && entity.publication_date && (
                    <div
                        className="user-list-item__year"
                        data-testid="user-list-item-year"
                    >
                        {formatYear(entity.publication_date)}
                    </div>
                )}
            </div>
        </div>
    );
};

export default UserListItem;