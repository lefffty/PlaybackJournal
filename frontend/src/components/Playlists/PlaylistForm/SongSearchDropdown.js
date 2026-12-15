import { useState } from "react";
import { Form, ListGroup, ListGroupItem } from "react-bootstrap";

const SongSearchDropdown = ({
    songs,
    selectedIds = [],
    onSelect,
    placeholder = "Поиск песен...",
}) => {
    const [query, setQuery] = useState("");
    const [showDropDown, setShowDropDown] = useState(false);

    const filteredSongs = query.trim()
        ? songs.filter((song) =>
              song.name.toLowerCase().includes(query.toLowerCase())
          )
        : [];

    const handleChange = (e) => {
        const value = e.target.value;
        setQuery(value);
        setShowDropDown(Boolean(value.trim()));
    };

    const handleSelect = (song) => {
        if (!selectedIds.includes(song.id)) {
            onSelect(song);
        }
        setQuery("");
        setShowDropDown(false);
    };

    return (
        <>
            <Form.Control
                type="text"
                value={query}
                onChange={handleChange}
                placeholder={placeholder}
                data-testid="song-search-input"
            />
            {showDropDown && filteredSongs.length > 0 && (
                <ListGroup
                    data-testid="song-search-dropdown"
                    style={{
                        position: "absolute",
                        width: "100%",
                        maxHeight: "200px",
                        overflowY: "auto",
                        zIndex: 1000,
                    }}
                >
                    {filteredSongs.map((song) => (
                        <ListGroupItem
                            key={song.id}
                            action
                            onClick={() => handleSelect(song)}
                            data-testid={`song-search-item-${song.id}`}
                        >
                            {song.name}
                        </ListGroupItem>
                    ))}
                </ListGroup>
            )}
        </>
    );
};

export default SongSearchDropdown;
