import Container from "react-bootstrap/Container";
import { Alert, Spinner } from "react-bootstrap";

import Pagination from "../Common/Pagination/Pagination";
import ArtistListItem from "./ArtistListItem";
import "./Artist.css";
import ArtistService from "../../services/ArtistService";
import { usePaginatedFetch } from "../../hooks/usePaginatedFetch";

const ITEMS_PER_PAGE = 10;

const Artists = () => {
    const {
        items: artists,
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
    } = usePaginatedFetch(ArtistService.readArtists, ITEMS_PER_PAGE);

    if (error) {
        return (
            <Alert data-testid="artists-error">
                <Alert.Heading>Error: {error}</Alert.Heading>
            </Alert>
        );
    }

    if (loading) {
        return (
            <Spinner
                data-testid="artists-spinner"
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
            {artists.map((artist) => (
                <ArtistListItem key={artist.id} artist={artist}/>
            ))}
            <Pagination {...paginationProps} />
        </Container>
    );
};

export default Artists;