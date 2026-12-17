import { Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaMusic } from "react-icons/fa";

import ScaleRating from "../Common/ScaleRating/ScaleRating";

const AlbumSongsList = ({
    token,
    album,
    songsRatings,
    onSongRatingChange,
}) => {
    return (
        <Card data-testid="album-songs-list" className="album-songs">
            <Card.Body className="album-songs__body">
                <h2
                    className="album-songs__title"
                    data-testid="album-songs-list-title"
                >
                    <FaMusic className="album-songs__title-icon" />
                    Список песен
                </h2>

                <div className="album-songs__list">
                    {album.songs.map((song, index) => (
                        <div className="album-song-row" key={song.id}>
                            <span className="album-song-row__index">
                                {index + 1}
                            </span>
                            <Link
                                to={`/songs/${song.id}/`}
                                className="album-song-row__name"
                            >
                                {song.name}
                            </Link>
                            {token && (
                                <div className="album-song-row__rating">
                                    <ScaleRating
                                        initialValue={songsRatings[song.id]}
                                        onRatingChange={(value) =>
                                            onSongRatingChange(song.id, value)
                                        }
                                    />
                                </div>
                            )}
                            <span className="album-song-row__duration">
                                {song.duration}
                            </span>
                        </div>
                    ))}
                </div>
            </Card.Body>
        </Card>
    );
};

export default AlbumSongsList;