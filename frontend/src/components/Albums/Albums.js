import { useEffect, useState } from "react";
import Container from "react-bootstrap/Container";
import { Alert, Spinner } from "react-bootstrap";

import Pagination from "../Common/Pagination/Pagination";
import AlbumService from '../../services/AlbumService';
import AlbumListItem from './AlbumListItem';

const Albums = (props) => {
    const [albums, setAlbums] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [nextPage, setNextPage] = useState(null);
    const [previousPage, setPreviousPage] = useState(null);
    const [totalItems, setTotalItems] = useState(null);
    const [maxPage, setMaxPage] = useState(null);
    const [minPage] = useState(1);
    const [itemsPerPage] = useState(10);
    
    useEffect(
        () => {
            AlbumService.readAlbums(currentPage)
            .then(
                (response) => {
                    setAlbums(response.data.results);
                    setNextPage(response.data.next);
                    setPreviousPage(response.data.previous);
                    if (!totalItems){
                        setTotalItems(response.data.count);
                        const divisionResult = response.data.count / itemsPerPage;
                        if (response.data.count % itemsPerPage === 0){
                            setMaxPage(divisionResult)
                        } else{
                            setMaxPage(Math.trunc(divisionResult) + 1);
                        }
                    }
                }
            )
            .catch(
                (e) => {
                    setError(e.toString());
                }
            )
            .finally(
                () => {
                    setLoading(false);
                }
            )
        },
        [currentPage]
    )

    const onNextPageClick = () => {
        setCurrentPage(currentPage + 1);
    }

    const onPreviousPageClick = () => {
        setCurrentPage(currentPage - 1);
    }

    const onFirstPageClick = () => {
        setCurrentPage(minPage);
    }

    const onLastPageClick = () => {
        setCurrentPage(maxPage);
    }

    if (error){
        return (
            <Alert data-testid="albums-error">
                <Alert.Heading>
                    Error: {error}
                </Alert.Heading>
            </Alert>
        )
    };

    if (loading){
        return (
            <Spinner data-testid="albums-spinner" animation={"grow"} variant={"primary"}/>
        )
    };

    return (
        <Container>
            <Pagination
                minPage={minPage}
                maxPage={maxPage}
                currentPage={currentPage}
                previousPage={previousPage}
                nextPage={nextPage}
                onFirstPageClick={onFirstPageClick}
                onPreviousPageClick={onPreviousPageClick}
                onNextPageClick={onNextPageClick}
                onLastPageClick={onLastPageClick}
            />
            {albums.map((album) => {
                return <AlbumListItem key={album.id} album={album} />;
            })}
            <Pagination
                minPage={minPage}
                maxPage={maxPage}
                currentPage={currentPage}
                previousPage={previousPage}
                nextPage={nextPage}
                onFirstPageClick={onFirstPageClick}
                onPreviousPageClick={onPreviousPageClick}
                onNextPageClick={onNextPageClick}
                onLastPageClick={onLastPageClick}
            />
        </Container>
    )
};


export default Albums;