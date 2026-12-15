import {Card, ListGroup} from "react-bootstrap";

import AlbumSongsListEntry from "./AlbumSongsListEntry";

const AlbumSongsList = ({token, album, songsRatings, onSongRatingChange}) => {
    return (
        <Card data-testid="album-songs-list" className="album-detail-section album-tracklist mb-4">
            <Card.Body>
                <Card.Title data-testid="album-songs-list-title" className="album-section-title">
                    Список песен:
                </Card.Title>
                <ListGroup variant="flush">
                    {album.songs.map(
                        (song, index) => (
                            <ListGroup.Item key={song.id} className="px-0">
                                <AlbumSongsListEntry
                                    index={index}
                                    songRating={songsRatings[song.id]}
                                    song={song}
                                    token={token}
                                    onSongRatingChange={onSongRatingChange}
                                />
                            </ListGroup.Item>
                        )
                    )}
                </ListGroup>
            </Card.Body>
        </Card>
    )
};

export default AlbumSongsList;