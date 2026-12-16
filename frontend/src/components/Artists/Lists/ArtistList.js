import { Fragment, useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Card, Alert, Spinner } from "react-bootstrap";
import Container from "react-bootstrap/Container";
import moment from "moment";
import { FaCompactDisc, FaUsers } from "react-icons/fa";

import ArtistService from "../../../services/ArtistService";
import "./ArtistList.css";

const MEDIA_BASE_URL = "http://localhost:8000";

const DATA_TYPES = {
    SIMILAR: "similar",
    DISCOGRAPHY: "discography",
};

const ArtistList = ({ dataType }) => {
    const { id } = useParams();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const isSimilar = dataType === DATA_TYPES.SIMILAR;

    useEffect(() => {
        let ignore = false;
        setLoading(true);
        setError("");

        const fetcher = isSimilar
            ? ArtistService.readSimilar
            : ArtistService.readDiscography;

        fetcher(id)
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
    }, [id, isSimilar]);

    if (error) {
        return (
            <Alert data-testid="artist-list-error">
                <Alert.Heading>Error: {error}</Alert.Heading>
            </Alert>
        );
    }

    if (loading) {
        return (
            <Spinner
                data-testid="artist-list-spinner"
                animation="grow"
                variant="primary"
            />
        );
    }

    const alignText = isSimilar ? "center" : "left";
    const imageBorderRadius = isSimilar ? "50%" : "5%";
    const title = isSimilar ? "Похожие исполнители" : "Дискография";
    const TitleIcon = isSimilar ? FaUsers : FaCompactDisc;
    const emptyText = isSimilar
        ? "Похожих исполнителей пока нет"
        : "Альбомов пока нет";

    return (
        <div data-testid="artist-list" className="artist-list-page">
            <Container className="artist-list__container">
                <Card className="artist-list__card">
                    <Card.Body className="artist-list__body">
                        <header className="artist-list__header">
                            <span className="artist-list__icon">
                                <TitleIcon />
                            </span>
                            <h1
                                className="artist-list__title"
                                data-testid="artist-list-title"
                            >
                                <span>{title}</span>
                            </h1>
                            {data.length > 0 && (
                                <span className="artist-list__count">
                                    {data.length}
                                </span>
                            )}
                        </header>

                        {data.length === 0 ? (
                            <div
                                className="artist-list__empty"
                                data-testid="artist-list-empty"
                            >
                                <p className="artist-list__empty-text">
                                    {emptyText}
                                </p>
                            </div>
                        ) : (
                            <div className="artist-list__grid">
                                {data.map((item) => {
                                    const itemLink = isSimilar
                                        ? `/artists/${item.id}/`
                                        : `/albums/${item.id}/`;
                                    const imageSrc = isSimilar
                                        ? `${MEDIA_BASE_URL}${item.avatar}`
                                        : `${MEDIA_BASE_URL}${item.cover}`;
                                    const itemName = isSimilar
                                        ? item.username
                                        : item.name;

                                    return (
                                        <div
                                            key={item.id}
                                            className="artist-list__item"
                                            data-testid="artist-list-item"
                                        >
                                            <div
                                                className="artist-list__cover-wrap"
                                                style={{
                                                    borderRadius: imageBorderRadius,
                                                }}
                                            >
                                                <Link
                                                    to={itemLink}
                                                    className="artist-list__cover-link"
                                                >
                                                    <img
                                                        src={imageSrc}
                                                        alt={itemName}
                                                        className="artist-list__cover"
                                                    />
                                                </Link>
                                            </div>

                                            <Link
                                                to={itemLink}
                                                className="artist-list__name-link"
                                            >
                                                <span
                                                    className="artist-list__name"
                                                    style={{
                                                        textAlign: alignText,
                                                    }}
                                                >
                                                    {itemName}
                                                </span>
                                            </Link>

                                            {!isSimilar && (
                                                <>
                                                    {Array.isArray(item.artists) &&
                                                        item.artists.length > 0 && (
                                                            <div className="artist-list__artists">
                                                                {item.artists.map(
                                                                    (artist, index) => (
                                                                        <Fragment
                                                                            key={artist.id}
                                                                        >
                                                                            <Link
                                                                                to={`/artists/${artist.id}/`}
                                                                                className="artist-list__artist-link"
                                                                            >
                                                                                {artist.username}
                                                                            </Link>
                                                                            {index <
                                                                                item.artists.length -
                                                                                    1 && ", "}
                                                                        </Fragment>
                                                                    )
                                                                )}
                                                            </div>
                                                        )}
                                                    {item.publication_date && (
                                                        <div className="artist-list__year">
                                                            {moment(
                                                                item.publication_date
                                                            ).format("YYYY")}
                                                        </div>
                                                    )}
                                                </>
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

export default ArtistList;