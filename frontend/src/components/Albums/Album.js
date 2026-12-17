import {useCallback, useEffect, useState} from "react";

import {useParams} from "react-router-dom";
import Container from "react-bootstrap/Container";
import {Spinner, Alert} from "react-bootstrap";

import ReviewForm from "../Reviews/Forms/ReviewForm";

import AlbumHeader from "./AlbumHeader";
import AlbumSongsList from "./AlbumSongsList";
import AlbumReviews from "./AlbumReviews";
import "./Album.css";

import AlbumService from "../../services/AlbumService";
import SongService from "../../services/SongService";

const Album = () => {
    const {id} = useParams();
    const [album, setAlbum] = useState(null);
    const [error, setError] = useState('');
    const token = localStorage.getItem('auth_token');
    const isAuthenticated = token && token !== '';
    const [reviews, setReviews] = useState([]);
    const [userAlbumData, setUserAlbumData] = useState({
        favourite: false,
        listened: false,
        wishlist: false,
        rating: 0,
    });
    const [reviewsStatistics, setReviewsStatistics] = useState({
        total: 0,
        negative: 0,
        neutral: 0,
        positive: 0,
    });
    const [isStatistics, setIsStatistics] = useState(false);
    const [songsRatings, setSongsRatings] = useState({});

    const fetchAlbumReviews = useCallback(() => {
        AlbumService.fetchStatistics(id)
            .then((response) => {
                const data = response.data;
                setReviewsStatistics(data);
                setIsStatistics(Boolean(data.total));
                if (data.total) {
                    AlbumService.fetchReviews(id)
                        .then((r) => setReviews(r.data))
                        .catch((e) => setError(e.toString()));
                }
            })
            .catch((e) => setError(e.toString()));
    }, [id]);

    useEffect(() => {
        AlbumService.readAlbum(id)
            .then((response) => {
                setAlbum(response.data);
                const initialRatings = {};
                response.data.songs.forEach((song) => {
                    initialRatings[song.id] = song.rating;
                });
                setSongsRatings(initialRatings);
            })
            .catch((e) => setError(e.toString()));

        fetchAlbumReviews();

        if (isAuthenticated) {
            AlbumService.userAlbum(id)
                .then((response) => setUserAlbumData(response.data))
                .catch((e) => setError(e.toString()));
        }
    }, [id, isAuthenticated, fetchAlbumReviews]);

    const handleReviewAdded = () => {
        fetchAlbumReviews();
    };

    const onSongRatingChange = (songId, value) => {
        const prevValue = songsRatings[songId];
        setSongsRatings((prev) => ({
            ...prev,
            [songId]: value,
        }));
        SongService.rateSong(songId, { rating: value }).catch(() => {
            setSongsRatings((prevState) => ({
                ...prevState,
                [songId]: prevValue,
            }));
        });
    };

    const onRatingChange = (value) => {
        const prev = userAlbumData.rating;
        setUserAlbumData((prevstate) => ({
            ...prevstate,
            rating: value,
        }));
        AlbumService.rateAlbum(id, { rating: value }).catch((e) => {
            setUserAlbumData((s) => ({...s, rating: prev}));
            setError(e.toString());
        });
    };

    const onListenedClick = () => {
        const prev = userAlbumData.listened;
        setUserAlbumData((prevstate) => ({
            ...prevstate,
            listened: !prevstate.listened,
        }));
        if (prev){
            AlbumService.untoggleListenedAlbum(id).catch((e) => {
                setUserAlbumData((s) => ({...s, listened: prev}));
                setError(e.toString());
            });
        } else {
            AlbumService.toggleListenedAlbum(id).catch((e) => {
                setUserAlbumData((s) => ({...s, listened: prev}));
                setError(e.toString());
            });
        }
    };

    const onWishlistClick = () => {
        const prev = userAlbumData.wishlist;
        setUserAlbumData((prevstate) => ({
            ...prevstate,
            wishlist: !prevstate.wishlist,
        }));
        if (prev){
            AlbumService.untoggleWishlistAlbum(id).catch((e) => {
                setUserAlbumData((s) => ({...s, wishlist: prev}));
                setError(e.toString());
            });
        } else {
            AlbumService.toggleWishlistAlbum(id).catch((e) => {
                setUserAlbumData((s) => ({...s, wishlist: prev}));
                setError(e.toString());
            });
        }
    };

    const onFavouriteClick = () => {
        const prev = userAlbumData.favourite;
        setUserAlbumData((prevstate) => ({
            ...prevstate,
            favourite: !prevstate.favourite,
        }));
        if (prev){
            AlbumService.untoggleFavouriteAlbum(id).catch((e) => {
                setUserAlbumData((state) => ({...state, favourite: prev}));
                setError(e.toString());
            });
        } else {
            AlbumService.toggleFavouriteAlbum(id).catch((e) => {
                setUserAlbumData((state) => ({...state, favourite: prev}));
                setError(e.toString());
            });
        }
    };

    if (error) {
        return (
            <Alert data-testid="album-error">
                <Alert.Heading>
                    Error: {error}
                </Alert.Heading>
            </Alert>
        );
    }

    if (!album) {
        return (
            <Spinner
                data-testid="album-spinner"
                animation={"grow"}
                variant={"primary"}
            />
        );
    }

    return (
        <div>
            <Container data-testid="album" className="album-detail-page">
                <AlbumHeader
                    isAuthenticated={isAuthenticated}
                    album={album}
                    userAlbumData={userAlbumData}
                    onRatingChange={onRatingChange}
                    onFavouriteClick={onFavouriteClick}
                    onListenedClick={onListenedClick}
                    onWishlistClick={onWishlistClick}
                />
                <AlbumSongsList
                    token={token}
                    album={album}
                    onSongRatingChange={onSongRatingChange}
                    songsRatings={songsRatings}
                />
                <AlbumReviews
                    id={album.id}
                    reviews={reviews}
                    isStatistics={isStatistics}
                    reviewsStatistics={reviewsStatistics}
                />
                {isAuthenticated && (
                    <div className="album-review-form">
                        <ReviewForm
                            albumId={id}
                            onReviewAdded={handleReviewAdded}
                        />
                    </div>
                )}
            </Container>
        </div>
    );
};

export default Album;