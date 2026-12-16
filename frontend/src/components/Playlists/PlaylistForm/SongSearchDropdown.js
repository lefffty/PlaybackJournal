import { useState } from "react";
import { Form } from "react-bootstrap";
import { FaSearch, FaMusic, FaCheck } from "react-icons/fa";

const SongSearchDropdown = ({
    songs,
    selectedIds = [],
    onSelect,
    placeholder = "Поиск песен...",
}) => {
    const [query, setQuery] = useState("");
    const [showDropDown, setShowDropDown] = useState(false);

    const trimmedQuery = query.trim();
    const filteredSongs = trimmedQuery
        ? songs.filter((song) =>
              song.name.toLowerCase().includes(trimmedQuery.toLowerCase())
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
        <div className="song-search">
            <div className="song-search__input-wrap">
                <FaSearch className="song-search__input-icon" />
                <Form.Control
                    type="text"
                    value={query}
                    onChange={handleChange}
                    placeholder={placeholder}
                    data-testid="song-search-input"
                    className="song-search__input"
                />
            </div>

            {showDropDown && (
                <div
                    className="song-search__dropdown"
                    data-testid="song-search-dropdown"
                >
                    {filteredSongs.length === 0 ? (
                        <div className="song-search__empty">
                            Ничего не найдено
                        </div>
                    ) : (
                        filteredSongs.map((song) => {
                            const isSelected = selectedIds.includes(song.id);
                            return (
                                <button
                                    type="button"
                                    key={song.id}
                                    className="song-search__item"
                                    onClick={() => handleSelect(song)}
                                    data-testid={`song-search-item-${song.id}`}
                                >
                                    <FaMusic className="song-search__item-icon" />
                                    <span className="song-search__item-name">
                                        {song.name}
                                    </span>
                                    {isSelected && (
                                        <FaCheck className="song-search__item-check" />
                                    )}
                                </button>
                            );
                        })
                    )}
                </div>
            )}
        </div>
    );
};

export default SongSearchDropdown;