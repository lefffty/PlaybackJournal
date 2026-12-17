import Container from "react-bootstrap/Container";
import { Alert, Spinner } from "react-bootstrap";
import { FaPlus } from "react-icons/fa";
import { Link } from "react-router-dom";

import "./Playlist.css";

import Pagination from "../Common/Pagination/Pagination";
import PlaylistService from "../../services/PlaylistService";
import { usePaginatedFetch } from "../../hooks/usePaginatedFetch";
import PlaylistListItem from "./PlaylistListItem";

const ITEMS_PER_PAGE = 10;

const Playlists = () => {
    const token = localStorage.getItem("auth_token");
    const isAuthenticated = token && token !== "";

    const {
        items: playlists,
        loading,
        error,
        currentPage,
        nextPage,
        previousPage,
        maxPage,
        minPage,
        onFirstPageClick,
        onPreviousPageClick,
        onNextPageClick,
        onLastPageClick,
    } = usePaginatedFetch(PlaylistService.fetchPlaylists, ITEMS_PER_PAGE);

    if (error) {
        return (
            <Alert data-testid="playlists-error">
                <Alert.Heading>Error: {error}</Alert.Heading>
            </Alert>
        );
    }

    if (loading) {
        return (
            <Spinner
                data-testid="playlists-spinner"
                animation="grow"
                variant="primary"
            />
        );
    }

    const paginationProps = {
        minPage,
        maxPage,
        currentPage,
        previousPage,
        nextPage,
        onFirstPageClick,
        onPreviousPageClick,
        onNextPageClick,
        onLastPageClick,
    };

    return (
        <Container>
            <Pagination {...paginationProps} />
            {isAuthenticated && (
                <div className="d-flex justify-content-end" data-testid="playlists-create">
                    <Link to="/playlists/create/">
                        <FaPlus size={30} title="Создать плейлист" />
                    </Link>
                </div>
            )}
            {playlists.map((playlist) => (
                <PlaylistListItem playlist={playlist}/>
            ))}
            <Pagination {...paginationProps} />
        </Container>
    );
};

export default Playlists;