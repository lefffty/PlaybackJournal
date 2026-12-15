import { useEffect, useState } from "react";
import Container from "react-bootstrap/Container";
import { useParams, } from "react-router-dom";
import { Card } from "react-bootstrap";

import GenreService from "../../services/GenreService";
import './Genre.css';

import ItemGrid from "../Common/ItemGrids/ItemGrid";
import GenreItem from "./GenreItem";

const Genre = (props) => {
    const {id} = useParams();
    const token = localStorage.getItem('auth_token');
    const isAuthenticated = token && token !== '';

    const [genre, setGenre] = useState(null);
    const [userGenreData, setUserGenreData] = useState({
        favourite: false,
    });
    const [error, setError] = useState('');

    useEffect(
        () => {
            GenreService.readGenre(id)
                .then((response) => { setGenre(response.data)} )
                .catch((e) => { setError(e.toString()) });
        },
        [id]
    )

    useEffect(
        () => {
            if (isAuthenticated){
                GenreService.userGenre(id)
                .then(
                    (response) => {
                        setUserGenreData(response.data);
                    }
                )
                .catch(
                    (e) => {
                        setError(e.toString());
                    }
                )
            }
        },
        [id, isAuthenticated]
    )

    const onFavouriteClick = (_) => {
        setUserGenreData(
            (prevstate) => ({
                ...prevstate,
                favourite: !prevstate.favourite,
            })
        )
        GenreService.favouriteGenre(id)
        .catch(
            e => setError(e.toString())
        )
    }

    if (!genre){
        return (
            <div>
                Loading...
            </div>
        )
    }

    if (error){
        return (
            <div>
                Error: {error}
            </div>
        )
    }

    return (
        <div>
            <Container>
                <Card className="mb-3 border-0">
                    <Card.Body>
                        <GenreItem
                            genre={genre}
                            isAuthenticated={isAuthenticated}
                            onFavouriteClick={onFavouriteClick}
                            userGenreData={userGenreData}
                        />
                        <ItemGrid
                            itemId={genre.id}
                            urlPathName={"genre"}
                            items={genre.artists}
                            itemsName={"Исполнители"}
                            urlPath={"artists"}
                            kind={"artists"}
                        />
                        <ItemGrid
                            itemId={genre.id}
                            urlPathName={"genre"}
                            items={genre.albums}
                            itemsName={"Альбомы"}
                            urlPath={"albums"}
                            kind={"albums"}
                        />
                    </Card.Body>
                </Card>
            </Container>
        </div>
    )
}

export default Genre;
