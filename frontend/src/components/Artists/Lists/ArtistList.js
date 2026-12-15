import React, { Fragment, useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Card, Row, Col, Alert, Spinner } from "react-bootstrap";
import Container from "react-bootstrap/Container";
import moment from "moment";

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

    return (
        <div>
            <Container>
                <Card className="mb-3 border-0">
                    <Card.Body>
                        <Card.Title className="fs-1 ms-3 mt-3">{title}</Card.Title>
                        <Row
                            className="g-0 ms-2 mt-4"
                            style={{ rowGap: "10px", gap: "90px" }}
                        >
                            {data.map((item) => {
                                const itemLink = isSimilar
                                    ? `/artists/${item.id}/`
                                    : `/albums/${item.id}/`;
                                const imageSrc = isSimilar
                                    ? `${MEDIA_BASE_URL}${item.avatar}`
                                    : `${MEDIA_BASE_URL}${item.cover}`;
                                const itemName = isSimilar ? item.username : item.name;

                                return (
                                    <Col
                                        key={item.id}
                                        className="p-0 flex-shrink-0 flex-grow-0"
                                    >
                                        <div
                                            style={{
                                                position: "relative",
                                                width: "240px",
                                                height: "240px",
                                            }}
                                        >
                                            <Link to={itemLink}>
                                                <Card.Img
                                                    src={imageSrc}
                                                    style={{
                                                        borderRadius: imageBorderRadius,
                                                        width: "240px",
                                                        height: "240px",
                                                        objectFit: "cover",
                                                    }}
                                                    className="album-cover"
                                                />
                                            </Link>
                                        </div>
                                        <Link
                                            to={itemLink}
                                            className="text-decoration-none fs-4 d-block"
                                            style={{ color: "black", width: "240px" }}
                                        >
                                            <Card.Text
                                                className="album-title"
                                                style={{ textAlign: alignText }}
                                            >
                                                {itemName}
                                            </Card.Text>
                                        </Link>
                                        {!isSimilar && (
                                            <>
                                                <span>
                                                    {item.artists.map((artist, index) => (
                                                        <Fragment key={artist.id}>
                                                            <Link
                                                                to={`/artists/${artist.id}/`}
                                                                className="text-muted text-decoration-none"
                                                            >
                                                                {artist.username}
                                                            </Link>
                                                            {index < item.artists.length - 1 && ", "}
                                                        </Fragment>
                                                    ))}
                                                </span>
                                                <div>
                                                    {moment(item.publication_date).format("YYYY")}
                                                </div>
                                            </>
                                        )}
                                    </Col>
                                );
                            })}
                        </Row>
                    </Card.Body>
                </Card>
            </Container>
        </div>
    );
};

export default ArtistList;