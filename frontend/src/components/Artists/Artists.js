import Container from "react-bootstrap/Container";
import { Alert, Spinner } from "react-bootstrap";
import { Card, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

import Pagination from "../Common/Pagination/Pagination";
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
            <Row>
                {artists.map((artist) => (
                    <Col key={artist.id} xs={12} className="mb-3">
                        <Card
                            style={{ maxWidth: "50%", maxHeight: "100%" }}
                            className="mx-auto border-0 artist-card"
                        >
                            <Link to={`/artists/${artist.id}/`}>
                                <Card.Img
                                    src={artist.avatar}
                                    className="img-fluid"
                                    style={{
                                        maxHeight: "50%",
                                        maxWidth: "100%",
                                    }}
                                />
                            </Link>
                            <Card.Body>
                                <Card.Title className="text-center">
                                    <Link
                                        to={`/artists/${artist.id}/`}
                                        className="text-decoration-none"
                                    >
                                        {artist.username}
                                    </Link>
                                </Card.Title>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
            <Pagination {...paginationProps} />
        </Container>
    );
};

export default Artists;