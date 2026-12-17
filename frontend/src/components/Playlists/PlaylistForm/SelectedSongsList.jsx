import { FaMusic, FaTimes } from "react-icons/fa";

const SelectedSongsList = ({ songs, onRemove }) => {
    if (!songs.length) return null;

    return (
        <div className="selected-songs" data-testid="selected-songs-list">
            {songs.map((song, index) => (
                <div
                    key={song.id}
                    className="selected-song"
                    data-testid={`selected-song-item-${song.id}`}
                >
                    <span className="selected-song__index">{index + 1}</span>
                    <FaMusic className="selected-song__icon" />
                    <span className="selected-song__name">{song.name}</span>
                    <button
                        type="button"
                        className="selected-song__remove"
                        onClick={() => onRemove(song.id)}
                        data-testid={`selected-song-remove-${song.id}`}
                        aria-label={`Удалить ${song.name}`}
                    >
                        <FaTimes />
                    </button>
                </div>
            ))}
        </div>
    );
};

export default SelectedSongsList;