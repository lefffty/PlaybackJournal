import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Alert, Container, Spinner } from "react-bootstrap";

import '../Albums/Album.css';
import './Lists/ArtistList.css';

import ItemGrid from "../Common/ItemGrids/ItemGrid";
import ArtistService from '../../services/ArtistService';
import ArtistItem from "./ArtistItem";

const Artist = (props) => {
    const [artist, setArtist] = useState(null);
    const params = useParams();
    const id = params.id;
    const token = localStorage.getItem('auth_token');
    const isAuthenticated = token && token !== '';
    const [error, setError] = useState('');
    const [userArtistData, setUserArtistData] = useState({
        favourite: false,
    });

    useEffect(
        () => {
            setArtist(null);
            ArtistService.readArtist(id)
            .then(
                (response) => {
                    setArtist(response.data);
                }
            )
            .catch(
                (e) => {
                    setError(e.toString());
                }
            )
        },
        [id]
    );

    useEffect(
        () => {
            if (token){
                ArtistService.userArtist(id)
                .then(
                    (response) => {
                        setUserArtistData(response.data);
                    }
                )
            }
        },
        [id, token]
    )

    const onFavouriteClick = (_) => {
        setUserArtistData(
            prevstate => ({
                ...prevstate,
                favourite: !prevstate.favourite
            })
        );
        ArtistService.favouriteArtist(id)
        .catch(
            (e) => setError(e.toString())
        )
    }

    if (error) {
        return (
            <Alert data-testid="albums-error">
                <Alert.Heading>Error: {error}</Alert.Heading>
            </Alert>
        );
    }

    if (!artist) {
        return (
            <Spinner
                data-testid="albums-spinner"
                animation="grow"
                variant="primary"
            />
        );
    }

    return (
        <div>
            <Container data-testid="artist-container">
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
        </div>
    )
};

export default Artist;