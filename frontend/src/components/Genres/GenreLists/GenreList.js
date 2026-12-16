import { Fragment, useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Alert, Card, Spinner } from "react-bootstrap";
import Container from "react-bootstrap/Container";
import moment from "moment";
import { FaCompactDisc, FaUsers } from "react-icons/fa";

import "./GenreList.css";
import GenreListFunction from "./Utils/GenreListFunction";

const MEDIA_BASE_URL = "http://localhost:8000";

const LIST_TYPE_CONFIG = {
    genreAlbums: {
        entityPath: "albums",
        nameKey: "name",
        imageKey: "cover",
        imageBorderRadius: "5%",
        alignText: "left",
        showYear: true,
        showArtists: true,
        icon: FaCompactDisc,
        emptyText: "В этом жанре пока нет альбомов",
    },
    genreArtists: {
        entityPath: "artists",
        nameKey: "username",
        imageKey: "avatar",
        imageBorderRadius: "50%",
        alignText: "center",
        showYear: false,
        showArtists: false,
        icon: FaUsers,
        emptyText: "В этом жанре пока нет исполнителей",
    },
};

const GenreList = ({ listType, cardTitle }) => {
    const { id } = useParams();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const config = LIST_TYPE_CONFIG[listType] ?? LIST_TYPE_CONFIG.genreAlbums;

    useEffect(() => {
        let ignore = false;
        setLoading(true);
        setError("");

        const fetchFunction = GenreListFunction(listType);
        if (!fetchFunction) {
            setError(`Unknown list type: ${listType}`);
            setLoading(false);
            return;
        }

        fetchFunction(id)
            .then((response) => {
                if (ignore) return;
                const payload = response.data?.results ?? response.data ?? [];
                setData(payload);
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
    }, [listType, id]);

    if (error) {
        return (
            <Alert data-testid="genre-list-error">
                <Alert.Heading>Error: {error}</Alert.Heading>
            </Alert>
        );
    }

    if (loading) {
        return (
            <Spinner
                data-testid="genre-list-spinner"
                animation="grow"
                variant="primary"
            />
        );
    }

    const TitleIcon = config.icon;
    const isEmpty = data.length === 0;

    return (
        <div data-testid="genre-list" className="genre-list-page">
            <Container className="genre-list__container">
                <Card className="genre-list__card">
                    <Card.Body className="genre-list__body">
                        <header className="genre-list__header">
                            <span className="genre-list__icon">
                                <TitleIcon />
                            </span>
                            <h1
                                className="genre-list__title"
                                data-testid="genre-list-title"
                            >
                                {cardTitle}
                            </h1>
                            {!isEmpty && (
                                <span className="genre-list__count">
                                    {data.length}
                                </span>
                            )}
                        </header>

                        {isEmpty ? (
                            <div
                                className="genre-list__empty"
                                data-testid="genre-list-empty"
                            >
                                <p className="genre-list__empty-text">
                                    {config.emptyText}
                                </p>
                            </div>
                        ) : (
                            <div className="genre-list__grid">
                                {data.map((item) => {
                                    const itemLink = `/${config.entityPath}/${item.id}/`;
                                    const imageSrc = `${MEDIA_BASE_URL}${item[config.imageKey]}`;
                                    const itemName = item[config.nameKey];

                                    return (
                                        <div
                                            key={item.id}
                                            className="genre-list__item"
                                            data-testid="genre-list-item"
                                        >
                                            <div
                                                className="genre-list__cover-wrap"
                                                style={{
                                                    borderRadius:
                                                        config.imageBorderRadius,
                                                }}
                                            >
                                                <Link
                                                    to={itemLink}
                                                    className="genre-list__cover-link"
                                                >
                                                    <img
                                                        src={imageSrc}
                                                        alt={itemName}
                                                        className="genre-list__cover"
                                                    />
                                                </Link>
                                            </div>

                                            <Link
                                                to={itemLink}
                                                className="genre-list__name-link"
                                            >
                                                <span
                                                    className="genre-list__name"
                                                    style={{
                                                        textAlign: config.alignText,
                                                    }}
                                                >
                                                    {itemName}
                                                </span>
                                            </Link>

                                            {config.showArtists &&
                                                Array.isArray(item.artists) &&
                                                item.artists.length > 0 && (
                                                    <div className="genre-list__artists">
                                                        {item.artists.map(
                                                            (artist, index) => (
                                                                <Fragment
                                                                    key={artist.id}
                                                                >
                                                                    <Link
                                                                        to={`/artists/${artist.id}/`}
                                                                        className="genre-list__artist-link"
                                                                    >
                                                                        {
                                                                            artist.username
                                                                        }
                                                                    </Link>
                                                                    {index <
                                                                        item.artists
                                                                            .length -
                                                                            1 && ", "}
                                                                </Fragment>
                                                            )
                                                        )}
                                                    </div>
                                                )}

                                            {config.showYear &&
                                                item.publication_date && (
                                                    <div className="genre-list__year">
                                                        {moment(
                                                            item.publication_date
                                                        ).format("YYYY")}
                                                    </div>
                                                )}
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </Card.Body>
                </Card>
            </Container>
        </div>
    );
};

export default GenreList;