import { useEffect, useState } from "react";
import {formatDateOrdinal} from "../../../utils/date";
import { Card, Row, Col, Alert, Spinner, Container, Button } from "react-bootstrap";
import { FaUser, FaAt, FaCalendarAlt, FaEnvelope } from "react-icons/fa";
import { Link } from "react-router-dom";
import "../AccountPages.css";

import ProfileLinksGroup from "./ProfileLinksGroup";
import UserService from "../../../services/UserService";

const MEDIA_BASE_URL = "http://localhost:8000";

const Profile = () => {
    const token = localStorage.getItem("auth_token");
    const isAuthenticated = Boolean(token && token !== "");

    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!isAuthenticated) {
            setLoading(false);
            return;
        }

        let ignore = false;
        setLoading(true);
        setError("");

        UserService.profile(token)
            .then((response) => {
                if (!ignore) setProfile(response.data);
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
    }, [token, isAuthenticated]);

    if (!isAuthenticated) {
        return (
            <Container className="profile-page">
                <Alert variant="warning" data-testid="profile-unauthorized">
                    You are not logged in. Please <Link to="/login/">login</Link>.
                </Alert>
            </Container>
        );
    }

    if (error) {
        return (
            <Container className="profile-page">
                <Alert data-testid="profile-error">
                    <Alert.Heading>Error: {error}</Alert.Heading>
                </Alert>
            </Container>
        );
    }

    if (loading || !profile) {
        return (
            <Container className="profile-page">
                <Spinner
                    data-testid="profile-spinner"
                    animation="grow"
                    variant="primary"
                />
            </Container>
        );
    }

    return (
        <Container data-testid="profile" className="profile-page">
            <header className="profile-page-heading">
                <span className="profile-page-eyebrow">YOUR MUSIC SPACE</span>
                <h1 className="profile-page-title">Your profile</h1>
            </header>
            <Card
                data-testid="profile-card"
                className="profile-summary-card mb-4"
            >
                <Row className="g-0">
                    <Col xs={12} md={4} className="profile-avatar-column">
                        <Card.Img
                            data-testid="profile-avatar"
                            src={`${MEDIA_BASE_URL}${profile.avatar}`}
                            alt={`${profile.username} profile`}
                            className="profile-avatar"
                        />
                    </Col>
                    <Col md={8}>
                        <Card.Body className="profile-summary-body">
                            <Card.Title className="profile-name" data-testid="profile-full-name">
                                <FaUser className="profile-meta-icon me-2" aria-hidden="true" />
                                {profile.first_name} {profile.last_name}
                            </Card.Title>
                            <Card.Text className="profile-meta-row" data-testid="profile-username">
                                <FaAt className="profile-meta-icon" aria-hidden="true" />
                                <span>{profile.username}</span>
                            </Card.Text>
                            <Card.Text className="profile-meta-row" data-testid="profile-email">
                                <FaEnvelope className="profile-meta-icon" aria-hidden="true" />
                                <span>{profile.email}</span>
                            </Card.Text>
                            <Card.Text className="profile-meta-row" data-testid="profile-registration-date">
                                <FaCalendarAlt className="profile-meta-icon" aria-hidden="true" />
                                <span>
                                    Joined {formatDateOrdinal(profile.registration_date)}
                                </span>
                            </Card.Text>
                            <Row className="profile-actions g-2">
                                <Col xs={12} sm={6}>
                                    <Link className="profile-action-link" to="/profile/password/">
                                        <Button
                                            variant="primary"
                                            data-testid="profile-change-password-btn"
                                        >
                                            Change password
                                        </Button>
                                    </Link>
                                </Col>
                                <Col xs={12} sm={6}>
                                    <Link
                                        className="profile-action-link profile-action-link-secondary"
                                        to="/profile/avatar/"
                                    >
                                        <Button
                                            variant="secondary"
                                            data-testid="profile-change-avatar-btn"
                                        >
                                            Change avatar
                                        </Button>
                                    </Link>
                                </Col>
                            </Row>
                        </Card.Body>
                    </Col>
                </Row>
            </Card>
            <Card
                data-testid="profile-links-card"
                className="profile-collections-card"
            >
                <div className="profile-collections-heading">
                    <span className="profile-collections-eyebrow">YOUR LIBRARY</span>
                    <h2 className="profile-collections-title">Your collections</h2>
                </div>
                <ProfileLinksGroup
                    groupHeader="Альбомы"
                    cardsTexts={["Любимые", "Оценки", "Прослушанные", "Буду слушать"]}
                    links={[
                        "/profile/favourite/albums",
                        "/profile/rated/albums",
                        "/profile/listened/albums",
                        "/profile/wishlist/albums",
                    ]}
                    mds={[3, 2, 4, 3]}
                />
                <ProfileLinksGroup
                    groupHeader="Плейлисты"
                    cardsTexts={["Любимые", "Оценки"]}
                    links={[
                        "/profile/favourite/playlists",
                        "/profile/rated/playlists",
                    ]}
                    mds={[4, 5]}
                />
                <ProfileLinksGroup
                    groupHeader="Исполнители"
                    cardsTexts={["Любимые"]}
                    links={["/profile/favourite/artists"]}
                    mds={[4]}
                />
                <ProfileLinksGroup
                    groupHeader="Рецензии"
                    cardsTexts={["Альбомы"]}
                    links={["/profile/reviews/"]}
                    mds={[3]}
                />
            </Card>
        </Container>
    );
};

export default Profile;