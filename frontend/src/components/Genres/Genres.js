import { Card, Container, Alert, Spinner } from "react-bootstrap";
import { Link } from "react-router-dom";

import Pagination from "../Common/Pagination/Pagination";
import GenreService from "../../services/GenreService";
import { usePaginatedFetch } from "../../hooks/usePaginatedFetch";
import "./Genre.css";

const Genres = () => {
    const {
        items: genres,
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
    } = usePaginatedFetch(GenreService.readGenres);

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

    if (error) {
        return (
            <Alert data-testid="genres-error">
                <Alert.Heading>Error: {error}</Alert.Heading>
            </Alert>
        );
    }

    if (loading) {
        return (
            <Spinner data-testid="genres-spinner" animation="grow" variant="primary" />
        );
    }

    return (
        <Container>
            <Pagination {...paginationProps} />
            {genres.map((genre) => (
                <Card key={genre.id} className="w-75 mb-3 mx-auto border-0 genre-card">
                    <Card.Body>
                        <Card.Title>
                            <Link
                                to={`/genres/${genre.id}/`}
                                className="text-decoration-none"
                            >
                                {genre.name}
                            </Link>
                        </Card.Title>
                        <Card.Text>{genre.description}</Card.Text>
                    </Card.Body>
                </Card>
            ))}
            <Pagination {...paginationProps} />
        </Container>
    );
};

export default Genres;