import { useEffect, useState } from "react";
import Container from "react-bootstrap/Container";
import { useSearchParams } from "react-router-dom";

import SearchService from "./../../services/SearchService";
import SearchAlbums from "./SearchAlbums";
import SearchArtists from "./SearchArtists";
import SearchPlaylists from "./SearchPlaylists";
import SearchSongs from "./SearchSongs";

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("q") || "";
  const [data, setData] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!searchQuery) return;
    setLoading(true);
    const params = {
      query: searchQuery,
    };
    SearchService.search(params)
      .then((response) => {
        setData(response.data);
        setError("");
      })
      .catch((e) => console.log(e.toString()))
      .finally(() => setLoading(false));
  }, [searchQuery]);

  if (loading) {
    return <Container>Loading...</Container>;
  }

  if (error) {
    return <Container>Error: {error}</Container>;
  }

  return (
    <Container>
      <h1>Результаты поиска для "{searchQuery}":</h1>
      {data.artists?.length > 0 ? (
        <SearchArtists data={data}/>
      ) : (
        <></>
      )}
      {data.albums?.length > 0 ? (
        <SearchAlbums data={data}/>
      ) : (
        <></>
      )}
      {data.songs?.length > 0 ? (
        <SearchSongs data={data}/>
      ) : (
        <></>
      )}
      {data.playlists?.length > 0 ? (
        <SearchPlaylists data={data}/>
      ) : (
        <></>
      )}
    </Container>
  );
};

export default SearchResults;
