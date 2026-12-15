import { useEffect, useState } from "react";
import Container from "react-bootstrap/Container";
import { Alert, Card, Spinner } from "react-bootstrap";
import { useParams } from "react-router-dom";

import GenreService from "../../services/GenreService";
import "./Genre.css";

import ItemGrid from "../Common/ItemGrids/ItemGrid";
import GenreItem from "./GenreItem";

const Genre = () => {
    const { id } = useParams();
    const token = localStorage.getItem("auth_token");
    const isAuthenticated = token && token !== "";

    const [genre, setGenre] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [userGenreData, setUserGenreData] = useState({ favourite: false });

    useEffect(() => {
        let ignore = false;
        setLoading(true);
        setError("");

        GenreService.readGenre(id)
            .then((response) => {
                if (!ignore) setGenre(response.data);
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
    }, [id]);

    useEffect(() => {
        if (!isAuthenticated) return;
        let ignore = false;

        GenreService.userGenre(id)
            .then((response) => {
                if (!ignore) setUserGenreData(response.data);
            })
            .catch((e) => {
                if (!ignore) setError(e.toString());
            });

        return () => {
            ignore = true;
        };
    }, [id, isAuthenticated]);

    const onFavouriteClick = () => {
        const prev = userGenreData.favourite;
        setUserGenreData((s) => ({ ...s, favourite: !prev }));
        GenreService.favouriteGenre(id).catch((e) => {
            setUserGenreData((s) => ({ ...s, favourite: prev }));
            setError(e.toString());
        });
    };

    if (error) {
        return (
            <Alert data-testid="genre-error">
                <Alert.Heading>Error: {error}</Alert.Heading>
            </Alert>
        );
    }

    if (loading || !genre) {
        return (
            <Spinner
                data-testid="genre-spinner"
                animation="grow"
                variant="primary"
            />
        );
    }

    return (
        <div>
            <Container>
                <Card data-testid="genre-card" className="mb-3 border-0">
                    <Card.Body>
                        <GenreItem
                            genre={genre}
                            isAuthenticated={isAuthenticated}
                            onFavouriteClick={onFavouriteClick}
                            userGenreData={userGenreData}
                        />
                        <ItemGrid
                            itemId={genre.id}
                            urlPathName="genre"
                            items={genre.artists}
                            itemsName="Исполнители"
                            urlPath="artists"
                            kind="artists"
                        />
                        <ItemGrid
                            itemId={genre.id}
                            urlPathName="genre"
                            items={genre.albums}
                            itemsName="Альбомы"
                            urlPath="albums"
                            kind="albums"
                        />
                    </Card.Body>
                </Card>
            </Container>
        </div>
    );
};

export default Genre;