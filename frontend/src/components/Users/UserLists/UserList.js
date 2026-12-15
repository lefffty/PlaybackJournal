import { useEffect, useState } from "react";
import { Alert, Card, Row, Spinner } from "react-bootstrap";
import {
    FaHeart,
    FaHeadphones,
    FaStar,
    FaBookmark,
    FaCommentDots,
    FaListUl,
} from "react-icons/fa";

import "./UserList.css";
import Review from "../../Reviews/Review";
import UserListFunction from "./Utils/UserListFunction";
import UserListItem from "./UserListItem";

const ALBUM_CONFIG = {
    itemKey: "album",
    nameKey: "name",
    imageKey: "cover",
    alignText: "left",
    imageBorderRadius: "5%",
    showYear: true,
    showArtists: true,
};

const ARTIST_CONFIG = {
    itemKey: "artist",
    nameKey: "username",
    imageKey: "avatar",
    alignText: "center",
    imageBorderRadius: "50%",
    showYear: false,
    showArtists: false,
};

const PLAYLIST_CONFIG = {
    itemKey: "playlist",
    nameKey: "name",
    imageKey: "cover",
    alignText: "left",
    imageBorderRadius: "5%",
    showYear: false,
    showArtists: false,
};

const LIST_TYPE_CONFIG = {
    favouriteAlbums: ALBUM_CONFIG,
    listenedAlbums: ALBUM_CONFIG,
    ratedAlbums: ALBUM_CONFIG,
    wishlistAlbums: ALBUM_CONFIG,
    favouriteArtists: ARTIST_CONFIG,
    favouritePlaylists: PLAYLIST_CONFIG,
    ratedPlaylists: PLAYLIST_CONFIG,
    reviews: { isReviews: true },
};

const ICON_BY_TYPE = {
    favouriteAlbums: FaHeart,
    listenedAlbums: FaHeadphones,
    ratedAlbums: FaStar,
    wishlistAlbums: FaBookmark,
    favouriteArtists: FaHeart,
    favouritePlaylists: FaHeart,
    ratedPlaylists: FaStar,
    reviews: FaCommentDots,
};

const EMPTY_TEXT_BY_TYPE = {
    favouriteAlbums: "Нет любимых альбомов",
    listenedAlbums: "Вы ещё ничего не прослушали",
    ratedAlbums: "Вы ещё не оценили ни один альбом",
    wishlistAlbums: "Список «Буду слушать» пуст",
    favouriteArtists: "Нет любимых исполнителей",
    favouritePlaylists: "Нет любимых плейлистов",
    ratedPlaylists: "Вы ещё не оценили ни один плейлист",
    reviews: "Рецензий пока нет",
};

const UserList = ({ listType, cardTitle }) => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const token = localStorage.getItem("auth_token");

    useEffect(() => {
        let ignore = false;
        setLoading(true);
        setError("");

        const cfg = LIST_TYPE_CONFIG[listType];
        if (!cfg) {
            setError(`Unknown list type: ${listType}`);
            setLoading(false);
            return;
        }

        const fetchFunction = UserListFunction(listType);
        if (!fetchFunction) {
            setError(`Unknown list type: ${listType}`);
            setLoading(false);
            return;
        }

        fetchFunction()
            .then((response) => {
                if (!ignore) setData(response.data);
            })
            .catch((e) => {
                if (!ignore) setError(e.toString());
            })
            .finally(() => {
                if (!ignore) setLoading(false);
            });

        return () => {
            ignore = true;
        };
    }, [listType, token]);

    if (error) {
        return (
            <Alert data-testid="user-list-error">
                <Alert.Heading>Error: {error}</Alert.Heading>
            </Alert>
        );
    }

    if (loading) {
        return (
            <Spinner
                data-testid="user-list-spinner"
                animation="grow"
                variant="primary"
            />
        );
    }

    const config = LIST_TYPE_CONFIG[listType];
    if (!config) return null;

    const isReviews = Boolean(config.isReviews);
    const isEmpty = data.length === 0;
    const Icon = ICON_BY_TYPE[listType] || FaListUl;
    const emptyText = EMPTY_TEXT_BY_TYPE[listType] || "Здесь пока ничего нет";

    return (
        <div data-testid="user-list" className="user-list">
            <div className="user-list__container">
                <Card className="user-list__card">
                    <Card.Body className="user-list__body">
                        <header className="user-list__header">
                            <span className="user-list__icon">
                                <Icon />
                            </span>
                            <h1
                                className="user-list__title"
                                data-testid="user-list-title"
                            >
                                {cardTitle}
                            </h1>
                            {!isEmpty && (
                                <span className="user-list__count">
                                    {data.length}
                                </span>
                            )}
                        </header>

                        {isEmpty ? (
                            <div
                                className="user-list__empty"
                                data-testid="user-list-empty"
                            >
                                <Icon className="user-list__empty-icon" />
                                <p className="user-list__empty-text">
                                    {emptyText}
                                </p>
                            </div>
                        ) : isReviews ? (
                            <Row className="g-3">
                                {data.map((item) => (
                                    <Review key={item.id} review={item} />
                                ))}
                            </Row>
                        ) : (
                            <div className="user-list__grid">
                                {data.map((item) => {
                                    const entity = item[config.itemKey];
                                    return (
                                        <UserListItem
                                            key={entity.id}
                                            item={item}
                                            entity={entity}
                                            config={config}
                                        />
                                    );
                                })}
                            </div>
                        )}
                    </Card.Body>
                </Card>
            </div>
        </div>
    );
};

export default UserList;