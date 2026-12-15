import Container from "react-bootstrap/Container";
import { Alert, Spinner } from "react-bootstrap";
import { Card, Col, Row } from "react-bootstrap";
import { FaPlus } from "react-icons/fa";
import { Link } from "react-router-dom";

import "./Playlist.css";

import Pagination from "../Common/Pagination/Pagination";
import PlaylistService from "../../services/PlaylistService";
import { usePaginatedFetch } from "../../hooks/usePaginatedFetch";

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
                <div className="d-flex justify-content-end">
                    <Link to="/playlists/create/">
                        <FaPlus size={30} title="Создать плейлист" />
                    </Link>
                </div>
            )}
            <div className="mb-3">
                {playlists.map((playlist) => (
                    <Card
                        key={playlist.id}
                        className="w-75 mb-3 mx-auto playlist-card border-0"
                    >
                        <Row className="g-0">
                            <Col md={4}>
                                <Card.Img
                                    src={playlist.cover}
                                    style={{
                                        aspectRatio: "1 / 1",
                                        objectFit: "cover",
                                    }}
                                />
                            </Col>
                            <Col md={8}>
                                <Card.Body>
                                    <Link
                                        to={`/playlists/${playlist.id}/`}
                                        className="text-decoration-none"
                                    >
                                        <Card.Title className="fs-2">
                                            {playlist.name}
                                        </Card.Title>
                                    </Link>
                                    <Card.Text>
                                        <span className="text-muted fs-4">
                                            Автор:{" "}
                                        </span>
                                        <span className="fs-4">
                                            <b>@{playlist.author.username}</b>
                                        </span>
                                    </Card.Text>
                                    <Card.Text>
                                        <span className="text-muted fs-4">
                                            Описание:{" "}
                                        </span>
                                        <span className="fs-4">
                                            {playlist.description}
                                        </span>
                                    </Card.Text>
                                </Card.Body>
                            </Col>
                        </Row>
                    </Card>
                ))}
            </div>
            <Pagination {...paginationProps} />
        </Container>
    );
};

export default Playlists;