import Container from "react-bootstrap/Container";
import { Alert, Spinner } from "react-bootstrap";
import { FaMicrophoneAlt } from "react-icons/fa";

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

    const isEmpty = artists.length === 0;

    return (
        <Container data-testid="artists-page" className="artists-page">
            <header className="artists-header">
                <span className="artists-header__icon">
                    <FaMicrophoneAlt />
                </span>
                <div className="artists-header__text">
                    <h1 className="artists-header__title">Исполнители</h1>
                    <p className="artists-header__subtitle">
                        Откройте для себя новые голоса и группы
                    </p>
                </div>
                {!isEmpty && (
                    <span
                        className="artists-header__count"
                        data-testid="artists-count"
                    >
                        {artists.length}
                    </span>
                )}
            </header>

            <div className="artists-pagination">
                <Pagination {...paginationProps} />
            </div>

            {isEmpty ? (
                <div className="artists-empty" data-testid="artists-empty">
                    <FaMicrophoneAlt className="artists-empty__icon" />
                    <p className="artists-empty__text">
                        Исполнителей пока нет
                    </p>
                </div>
            ) : (
                <div className="artists-grid">
                    {artists.map((artist) => (
                        <ArtistListItem key={artist.id} artist={artist} />
                    ))}
                </div>
            )}

            <div className="artists-pagination">
                <Pagination {...paginationProps} />
            </div>
        </Container>
    );
};

export default Artists;