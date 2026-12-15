import { ListGroup, Button } from "react-bootstrap";

const SelectedSongsList = ({ songs, onRemove }) => {
    if (!songs.length) return null;

    return (
        <ListGroup className="mt-2" data-testid="selected-songs-list">
            {songs.map((song) => (
                <ListGroup.Item
                    key={song.id}
                    className="d-flex justify-content-between align-items-center"
                    data-testid={`selected-song-item-${song.id}`}
                >
                    {song.name}
                    <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => onRemove(song.id)}
                        data-testid={`selected-song-remove-${song.id}`}
                    >
                        ✕
                    </Button>
                </ListGroup.Item>
            ))}
        </ListGroup>
    );
};

export default SelectedSongsList;