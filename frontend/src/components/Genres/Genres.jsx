import { Container, Alert, Spinner } from "react-bootstrap";

import Pagination from "../Common/Pagination/Pagination";
import GenreService from "../../services/GenreService";
import GenreListItem from "./GenreListItem";
import GenreListItemSkeleton from "./GenreListItemSkeleton";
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
      <Container data-testid="albums-spinner" className="albums-page">
        {Array.from({ length: 10 }).map((_, index) => (
          <GenreListItemSkeleton key={index} />
        ))}
      </Container>
    );
  }

  return (
    <Container>
      <Pagination {...paginationProps} />
      {genres.map((genre) => (
        <GenreListItem genre={genre} />
      ))}
      <Pagination {...paginationProps} />
    </Container>
  );
};

export default Genres;
