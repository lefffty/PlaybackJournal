import { Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaMusic } from "react-icons/fa";

const PlaylistSongsList = ({ songs }) => {
    return (
        <Card data-testid="playlist-songs-list" className="playlist-songs">
            <Card.Body className="playlist-songs__body">
                <h2 className="playlist-songs__title">
                    <FaMusic className="playlist-songs__title-icon" />
                    Список песен:
                </h2>

                {songs.length === 0 ? (
                    <div
                        className="playlist-songs__empty"
                        data-testid="playlist-songs-empty"
                    >
                        <FaMusic className="playlist-songs__empty-icon" />
                        <p className="playlist-songs__empty-text">
                            В плейлисте пока нет песен
                        </p>
                    </div>
                ) : (
                    <div className="playlist-songs__list">
                        {songs.map((song, index) => (
                            <Link
                                key={song.id}
                                to={`/songs/${song.id}/`}
                                className="playlist-song-row"
                                data-testid="playlist-song-item"
                            >
                                <span className="playlist-song-row__index">
                                    {index + 1}
                                </span>
                                <span className="playlist-song-row__name">
                                    {song.name}
                                </span>
                                <span className="playlist-song-row__duration">
                                    {song.duration}
                                </span>
                            </Link>
                        ))}
                    </div>
                )}
            </Card.Body>
        </Card>
    );
};

export default PlaylistSongsList;