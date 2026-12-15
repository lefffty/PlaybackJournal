import { useEffect, useState } from "react";
import Container from "react-bootstrap/Container";
import Alert from "react-bootstrap/Alert";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Form, Card, Button, Spinner } from "react-bootstrap";

import SongService from "../../services/SongService";
import PlaylistService from "../../services/PlaylistService";

import SongSearchDropdown from "./PlaylistForm/SongSearchDropdown";
import SelectedSongsList from "./PlaylistForm/SelectedSongsList";

const CreateEditPlaylist = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditMode = Boolean(id);

    const token = localStorage.getItem("auth_token");
    const isAuthenticated = token && token !== "";

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        cover: "",
        songs: [],
    });
    const [songs, setSongs] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(isEditMode);

    useEffect(() => {
        if (!isAuthenticated) return;

        let ignore = false;
        SongService.fetchSongs()
            .then((response) => {
                if (!ignore) setSongs(response.data);
            })
            .catch((e) => {
                if (!ignore) setError(e.toString());
            });

        return () => {
            ignore = true;
        };
    }, [isAuthenticated]);

    useEffect(() => {
        if (!isEditMode) return;

        let ignore = false;
        setLoading(true);
        setError("");

        PlaylistService.fetchPlaylist(id)
            .then((response) => {
                if (ignore) return;
                const playlist = response.data;
                setFormData({
                    name: playlist.name,
                    description: playlist.description,
                    cover: "", 
                    songs: playlist.songs.map((s) => ({ id: s.id, name: s.name })),
                });
            })
            .catch((e) => {
                if (!ignore) setError(e.toString());
            })
            .finally(() => {
                if (!ignore) setLoading(false);
            });

        return () => {
            ignore = true;
        };
    }, [id, isEditMode]);

    const handleSelectSong = (song) => {
        setFormData((prev) => {
            if (prev.songs.some((s) => s.id === song.id)) return prev;
            return {
                ...prev,
                songs: [...prev.songs, { id: song.id, name: song.name }],
            };
        });
    };

    const handleRemoveSong = (songId) => {
        setFormData((prev) => ({
            ...prev,
            songs: prev.songs.filter((s) => s.id !== songId),
        }));
    };

    const handleCoverFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => {
            setFormData((prev) => ({ ...prev, cover: reader.result }));
        };
        reader.readAsDataURL(file);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");

        if (!formData.name.trim()) {
            setError("Название плейлиста не может быть пустым");
            return;
        }

        const data = {
            name: formData.name,
            description: formData.description,
            songs: formData.songs.map((s) => ({ id: s.id })),
        };
        if (formData.cover) {
            data.cover = formData.cover;
        }

        if (isEditMode) {
            PlaylistService.updatePlaylist(id, data)
                .then(() => navigate(`/playlists/${id}/`))
                .catch((e) => setError(e.toString()));
        } else {
            PlaylistService.createPlaylist(data)
                .then((response) => navigate(`/playlists/${response.data.id}/`))
                .catch((e) => setError(e.toString()));
        }
    };

    if (!isAuthenticated) {
        return (
            <Container>
                <Alert variant="warning" data-testid="playlist-form-unauthorized">
                    You are not logged in. Please <Link to="/login/">login</Link>.
                </Alert>
            </Container>
        );
    }

    if (loading) {
        return (
            <Container>
                <Spinner
                    data-testid="playlist-form-spinner"
                    animation="grow"
                    variant="primary"
                />
            </Container>
        );
    }

    return (
        <Container>
            {error && (
                <Alert
                    variant="danger"
                    dismissible
                    onClose={() => setError("")}
                    data-testid="playlist-form-error"
                >
                    {error}
                </Alert>
            )}
            <Card data-testid="playlist-form-card">
                <Card.Header>
                    <b>
                        {isEditMode
                            ? "Редактировать плейлист"
                            : "Создать плейлист"}
                    </b>
                </Card.Header>
                <Card.Body>
                    <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-3">
                            <Form.Label>Название плейлиста</Form.Label>
                            <Form.Control
                                type="text"
                                value={formData.name}
                                onChange={(e) =>
                                    setFormData((p) => ({ ...p, name: e.target.value }))
                                }
                                data-testid="playlist-form-name"
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Описание плейлиста</Form.Label>
                            <Form.Control
                                as="textarea"
                                value={formData.description}
                                onChange={(e) =>
                                    setFormData((p) => ({
                                        ...p,
                                        description: e.target.value,
                                    }))
                                }
                                data-testid="playlist-form-description"
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Обложка</Form.Label>
                            <Form.Control
                                type="file"
                                accept=".png, .jpg"
                                onChange={handleCoverFileChange}
                                data-testid="playlist-form-cover"
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Песни</Form.Label>
                            <SongSearchDropdown
                                songs={songs}
                                selectedIds={formData.songs.map((s) => s.id)}
                                onSelect={handleSelectSong}
                            />
                            <SelectedSongsList
                                songs={formData.songs}
                                onRemove={handleRemoveSong}
                            />
                        </Form.Group>
                        <Button type="submit" data-testid="playlist-form-submit">
                            {isEditMode ? "Сохранить" : "Создать"}
                        </Button>
                    </Form>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default CreateEditPlaylist;