import { useEffect, useState } from "react";
import moment from "moment";
import { Card, Row, Col, Alert, Spinner, Container, Button } from "react-bootstrap";
import { FaUser, FaAt, FaCalendarAlt, FaEnvelope } from "react-icons/fa";
import { Link } from "react-router-dom";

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
            <Container>
                <Alert variant="warning" data-testid="profile-unauthorized">
                    You are not logged in. Please <Link to="/login/">login</Link>.
                </Alert>
            </Container>
        );
    }

    if (error) {
        return (
            <Container>
                <Alert data-testid="profile-error">
                    <Alert.Heading>Error: {error}</Alert.Heading>
                </Alert>
            </Container>
        );
    }

    if (loading || !profile) {
        return (
            <Container>
                <Spinner
                    data-testid="profile-spinner"
                    animation="grow"
                    variant="primary"
                />
            </Container>
        );
    }

    return (
        <Container data-testid="profile">
            <Card
                data-testid="profile-card"
                className="mx-auto mb-3 border-0"
                style={{ maxWidth: "900px" }}
            >
                <Row className="g-0">
                    <Col md={4}>
                        <Card.Img
                            data-testid="profile-avatar"
                            src={`${MEDIA_BASE_URL}${profile.avatar}`}
                            style={{ width: "100%", height: "auto", objectFit: "cover" }}
                        />
                    </Col>
                    <Col md={8}>
                        <Card.Body>
                            <Card.Title className="fs-2" data-testid="profile-full-name">
                                <FaUser className="me-2 fs-1" />{" "}
                                {profile.first_name} {profile.last_name}
                            </Card.Title>
                            <Card.Text className="fs-4" data-testid="profile-username">
                                <FaAt className="me-2 fs-1" /> {profile.username}
                            </Card.Text>
                            <Card.Text className="fs-4" data-testid="profile-email">
                                <FaEnvelope className="me-2 fs-1" /> {profile.email}
                            </Card.Text>
                            <Card.Text className="fs-4" data-testid="profile-registration-date">
                                <FaCalendarAlt className="me-2 fs-1" />{" "}
                                {moment(profile.registration_date).format("Do MMMM YYYY")}
                            </Card.Text>
                            <Row className="mt-4">
                                <Col xs={6} className="d-flex justify-content-center">
                                    <Link to="/profile/password/">
                                        <Button
                                            variant="primary"
                                            data-testid="profile-change-password-btn"
                                        >
                                            Change password
                                        </Button>
                                    </Link>
                                </Col>
                                <Col xs={6} className="d-flex justify-content-center">
                                    <Link to="/profile/avatar/">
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
                className="mx-auto border-0"
                style={{ maxWidth: "900px" }}
            >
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