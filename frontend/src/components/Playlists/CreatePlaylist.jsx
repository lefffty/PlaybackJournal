import { useEffect, useState } from "react";
import Alert from "react-bootstrap/Alert";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Button, Card, Form, Spinner } from "react-bootstrap";
import {
    FaPlus,
    FaEdit,
    FaPen,
    FaAlignLeft,
    FaImage,
    FaMusic,
    FaUpload,
} from "react-icons/fa";

import SongService from "../../services/SongService";
import PlaylistService from "../../services/PlaylistService";

import SongSearchDropdown from "./PlaylistForm/SongSearchDropdown";
import SelectedSongsList from "./PlaylistForm/SelectedSongsList";
import "./CreateEditPlaylist.css";

const DESCRIPTION_MAX = 1000;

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
    const [submitting, setSubmitting] = useState(false);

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

        setSubmitting(true);
        const request = isEditMode
            ? PlaylistService.updatePlaylist(id, data).then(() =>
                  navigate(`/playlists/${id}/`)
              )
            : PlaylistService.createPlaylist(data).then((response) =>
                  navigate(`/playlists/${response.data.id}/`)
              );

        request
            .catch((e) => setError(e.toString()))
            .finally(() => setSubmitting(false));
    };

    if (!isAuthenticated) {
        return (
            <div className="playlist-form-page">
                <div className="playlist-form-page__container">
                    <Alert
                        variant="warning"
                        data-testid="playlist-form-unauthorized"
                    >
                        You are not logged in. Please{" "}
                        <Link to="/login/">login</Link>.
                    </Alert>
                </div>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="playlist-form-page">
                <div className="playlist-form-page__container playlist-form-page__loading">
                    <Spinner
                        data-testid="playlist-form-spinner"
                        animation="grow"
                        variant="primary"
                    />
                </div>
            </div>
        );
    }

    const titleText = isEditMode
        ? "Редактировать плейлист"
        : "Создать плейлист";
    const subtitleText = isEditMode
        ? "Обновите информацию о плейлисте"
        : "Соберите треки в один плейлист";
    const submitText = isEditMode ? "Сохранить" : "Создать";
    const HeaderIcon = isEditMode ? FaEdit : FaPlus;

    return (
        <div className="playlist-form-page">
            <div className="playlist-form-page__container">
                <Card
                    className="playlist-form-card"
                    data-testid="playlist-form-card"
                >
                    <div className="playlist-form-card__header">
                        <span className="playlist-form-card__icon">
                            <HeaderIcon />
                        </span>
                        <div>
                            <h1 className="playlist-form-card__title">
                                {titleText}
                            </h1>
                            <p className="playlist-form-card__subtitle">
                                {subtitleText}
                            </p>
                        </div>
                    </div>

                    {error && (
                        <Alert
                            variant="danger"
                            dismissible
                            onClose={() => setError("")}
                            data-testid="playlist-form-error"
                            className="playlist-form-card__error"
                        >
                            {error}
                        </Alert>
                    )}

                    <Card.Body className="playlist-form-card__body">
                        <Form onSubmit={handleSubmit} className="playlist-form">
                            <Form.Group className="playlist-form__group">
                                <div className="playlist-form__field-header">
                                    <Form.Label className="playlist-form__label">
                                        <FaPen className="playlist-form__label-icon" />
                                        Название плейлиста
                                    </Form.Label>
                                </div>
                                <Form.Control
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) =>
                                        setFormData((p) => ({
                                            ...p,
                                            name: e.target.value,
                                        }))
                                    }
                                    data-testid="playlist-form-name"
                                    placeholder="Например: «Лучшее за 2024»
                                    "
                                />
                            </Form.Group>

                            <Form.Group className="playlist-form__group">
                                <div className="playlist-form__field-header">
                                    <Form.Label className="playlist-form__label">
                                        <FaAlignLeft className="playlist-form__label-icon" />
                                        Описание плейлиста
                                    </Form.Label>
                                    <span className="playlist-form__counter">
                                        {formData.description.length} / {DESCRIPTION_MAX}
                                    </span>
                                </div>
                                <Form.Control
                                    as="textarea"
                                    rows={3}
                                    value={formData.description}
                                    onChange={(e) =>
                                        setFormData((p) => ({
                                            ...p,
                                            description: e.target.value,
                                        }))
                                    }
                                    data-testid="playlist-form-description"
                                    maxLength={DESCRIPTION_MAX}
                                    placeholder="Пару слов о том, что внутри..."
                                />
                            </Form.Group>

                            <Form.Group className="playlist-form__group">
                                <div className="playlist-form__field-header">
                                    <Form.Label className="playlist-form__label">
                                        <FaImage className="playlist-form__label-icon" />
                                        Обложка
                                    </Form.Label>
                                </div>
                                <label className="playlist-form__cover-upload">
                                    <Form.Control
                                        type="file"
                                        accept=".png, .jpg"
                                        onChange={handleCoverFileChange}
                                        data-testid="playlist-form-cover"
                                        className="visually-hidden"
                                    />
                                    {formData.cover ? (
                                        <div className="playlist-form__cover-preview">
                                            <img
                                                src={formData.cover}
                                                alt="Превью обложки"
                                            />
                                            <div className="playlist-form__cover-overlay">
                                                <FaUpload />
                                                <span>Изменить обложку</span>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="playlist-form__cover-placeholder">
                                            <FaImage className="playlist-form__cover-placeholder-icon" />
                                            <span className="playlist-form__cover-placeholder-text">
                                                Нажмите, чтобы загрузить обложку
                                            </span>
                                            <span className="playlist-form__cover-placeholder-hint">
                                                JPG или PNG
                                            </span>
                                        </div>
                                    )}
                                </label>
                            </Form.Group>

                            {/* Songs */}
                            <Form.Group className="playlist-form__group">
                                <div className="playlist-form__field-header">
                                    <Form.Label className="playlist-form__label">
                                        <FaMusic className="playlist-form__label-icon" />
                                        Песни
                                    </Form.Label>
                                </div>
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

                            <div className="playlist-form__actions">
                                <Button
                                    type="submit"
                                    data-testid="playlist-form-submit"
                                    className="playlist-form__submit"
                                    disabled={submitting}
                                >
                                    {submitText}
                                </Button>
                            </div>
                        </Form>
                    </Card.Body>
                </Card>
            </div>
        </div>
    );
};

export default CreateEditPlaylist;