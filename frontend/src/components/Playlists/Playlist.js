import { useEffect, useState } from "react";
import Container from "react-bootstrap/Container";
import { Alert, Spinner } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";

import PlaylistService from "../../services/PlaylistService";
import UserService from "../../services/UserService";

import PlaylistHeader from "./PlaylistHeader";
import PlaylistSongsList from "./PlaylistSongsList";
import DeletePlaylistModal from "./DeletePlaylistModal";
import "./PlaylistDetail.css";

const PLAYLISTS_LIST_PATH = "/playlists/";

const Playlist = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const token = localStorage.getItem("auth_token");
    const isAuthenticated = token && token !== "";

    const [playlist, setPlaylist] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [userId, setUserId] = useState(null);
    const [userPlaylistData, setUserPlaylistData] = useState({
        rating: 0,
        favourite: false,
    });
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    useEffect(() => {
        let ignore = false;
        setLoading(true);
        setError("");

        PlaylistService.fetchPlaylist(id)
            .then((response) => {
                if (!ignore) setPlaylist(response.data);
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
    }, [id]);

    useEffect(() => {
        if (!token) return;
        let ignore = false;

        PlaylistService.userPlaylist(id)
            .then((response) => {
                if (!ignore) setUserPlaylistData(response.data);
            })
            .catch((e) => {
                if (!ignore) setError(e.toString());
            });

        return () => {
            ignore = true;
        };
    }, [id, token]);

    useEffect(() => {
        if (!token) return;
        let ignore = false;

        UserService.profile()
            .then((response) => {
                if (!ignore) setUserId(response.data.id);
            })
            .catch((e) => {
                if (!ignore) setError(e.toString());
            });

        return () => {
            ignore = true;
        };
    }, [token]);

    const onFavouriteClick = () => {
        const prev = userPlaylistData.favourite;
        setUserPlaylistData((s) => ({ ...s, favourite: !prev }));
        if (!prev){
            PlaylistService.toggleFavouritePlaylist(id).catch((e) => {
                setUserPlaylistData((s) => ({ ...s, favourite: prev }));
                setError(e.toString());
            });
        } else {
            PlaylistService.untoggleFavouritePlaylist(id).catch((e) => {
                setUserPlaylistData((s) => ({ ...s, favourite: prev }));
                setError(e.toString());
            });
        }
    };

    const onRatingChange = (value) => {
        const prev = userPlaylistData.rating;
        setUserPlaylistData((s) => ({ ...s, rating: value }));
        PlaylistService.ratePlaylist(id, { rating: value }).catch((e) => {
            setUserPlaylistData((s) => ({ ...s, rating: prev }));
            setError(e.toString());
        });
    };

    const onDeleteConfirm = () => {
        PlaylistService.deletePlaylist(id)
            .then(() => navigate(PLAYLISTS_LIST_PATH))
            .catch((e) => {
                setError(e.toString());
                setShowDeleteModal(false);
            });
    };

    if (error) {
        return (
            <Alert data-testid="playlist-error">
                <Alert.Heading>Error: {error}</Alert.Heading>
            </Alert>
        );
    }

    if (loading || !playlist) {
        return (
            <Spinner
                data-testid="playlist-spinner"
                animation="grow"
                variant="primary"
            />
        );
    }

    const isOwner = userId !== null && userId === playlist.author.id;
    const canRate = isAuthenticated && userId !== null && !isOwner;

    return (
        <div>
            <Container className="playlist-detail-page">
                <PlaylistHeader
                    playlist={playlist}
                    isAuthenticated={isAuthenticated}
                    isOwner={isOwner}
                    canRate={canRate}
                    userPlaylistData={userPlaylistData}
                    onFavouriteClick={onFavouriteClick}
                    onRatingChange={onRatingChange}
                    onDeleteClick={() => setShowDeleteModal(true)}
                />
                <PlaylistSongsList songs={playlist.songs} />
                {isOwner && (
                    <DeletePlaylistModal
                        show={showDeleteModal}
                        onHide={() => setShowDeleteModal(false)}
                        onConfirm={onDeleteConfirm}
                    />
                )}
            </Container>
        </div>
    );
};

export default Playlist;