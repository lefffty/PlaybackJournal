import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Alert, Container, Spinner } from "react-bootstrap";

import "./Artist.css";

import ItemGrid from "../Common/ItemGrids/ItemGrid";
import ArtistService from "../../services/ArtistService";
import ArtistItem from "./ArtistItem";

const Artist = () => {
    const [artist, setArtist] = useState(null);
    const { id } = useParams();
    const token = localStorage.getItem("auth_token");
    const isAuthenticated = token && token !== "";
    const [error, setError] = useState("");
    const [userArtistData, setUserArtistData] = useState({
        favourite: false,
    });

    useEffect(() => {
        let ignore = false;
        setArtist(null);
        setError("");

        ArtistService.readArtist(id)
            .then((response) => {
                if (!ignore) setArtist(response.data);
            })
            .catch((e) => {
                if (!ignore) setError(e.toString());
            });

        return () => {
            ignore = true;
        };
    }, [id]);

    useEffect(() => {
        if (!token) return;
        let ignore = false;

        ArtistService.userArtist(id)
            .then((response) => {
                if (!ignore) setUserArtistData(response.data);
            })
            .catch((e) => {
                if (!ignore) setError(e.toString());
            });

        return () => {
            ignore = true;
        };
    }, [id, token]);

    const onFavouriteClick = () => {
        const prev = userArtistData.favourite;
        setUserArtistData((prevstate) => ({
            ...prevstate,
            favourite: !prevstate.favourite,
        }));
        ArtistService.favouriteArtist(id).catch((e) => {
            setUserArtistData((prevstate) => ({
                ...prevstate,
                favourite: prev,
            }));
            setError(e.toString());
        });
    };

    if (error) {
        return (
            <Alert data-testid="artist-error">
                <Alert.Heading>Error: {error}</Alert.Heading>
            </Alert>
        );
    }

    if (!artist) {
        return (
            <Spinner
                data-testid="artist-spinner"
                animation="grow"
                variant="primary"
            />
        );
    }

    return (
        <Container data-testid="artist-container" className="artist-detail-page">
            <ArtistItem
                artist={artist}
                isAuthenticated={isAuthenticated}
                onFavouriteClick={onFavouriteClick}
                userArtistData={userArtistData}
            />
            <ItemGrid
                itemId={artist.id}
                items={artist.albums}
                itemsName={"Альбомы"}
                urlPath={"albums"}
                urlPathName={"artists"}
                kind={"discography"}
            />
            <ItemGrid
                itemId={artist.id}
                items={artist.similar}
                itemsName={"Похожие исполнители"}
                urlPathName={"artists"}
                urlPath={"artists"}
                kind={"similar"}
            />
        </Container>
    );
};

export default Artist;