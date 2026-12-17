import Container from "react-bootstrap/Container";
import { Alert } from "react-bootstrap";
import "react-loading-skeleton/dist/skeleton.css";

import Pagination from "../Common/Pagination/Pagination";
import AlbumService from "../../services/AlbumService";
import AlbumListItem from "./AlbumListItem";
import AlbumListItemSkeleton from "./AlbumListItemSkeleton";
import { usePaginatedFetch } from "../../hooks/usePaginatedFetch";

const ITEMS_PER_PAGE = 10;

const Albums = () => {
  const {
    items: albums,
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
  } = usePaginatedFetch(AlbumService.readAlbums, ITEMS_PER_PAGE);

  if (error) {
    return (
      <Alert data-testid="albums-error">
        <Alert.Heading>Error: {error}</Alert.Heading>
      </Alert>
    );
  }

  if (loading) {
    return (
      <Container data-testid="albums-spinner" className="albums-page">
        {Array.from({ length: 3 }).map((_, index) => (
          <AlbumListItemSkeleton key={index} />
        ))}
      </Container>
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
      {albums.map((album) => (
        <AlbumListItem key={album.id} album={album} />
      ))}
      <Pagination {...paginationProps} />
    </Container>
  );
};

export default Albums;
