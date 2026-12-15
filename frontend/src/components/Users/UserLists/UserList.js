import { useEffect, useState } from "react";
import { Alert, Card, Container, Row, Spinner } from "react-bootstrap";

import "./UserList.css";
import Review from "../../Reviews/Review";
import UserListFunction from "./Utils/UserListFunction";
import UserListItem from "./UserListItem";

const ALBUM_CONFIG = {
    itemKey: "album",
    nameKey: "name",
    imageKey: "cover",
    alignText: "left",
    imageBorderRadius: "5%",
    showYear: true,
    showArtists: true,
};

const ARTIST_CONFIG = {
    itemKey: "artist",
    nameKey: "username",
    imageKey: "avatar",
    alignText: "center",
    imageBorderRadius: "50%",
    showYear: false,
    showArtists: false,
};

const PLAYLIST_CONFIG = {
    itemKey: "playlist",
    nameKey: "name",
    imageKey: "cover",
    alignText: "left",
    imageBorderRadius: "5%",
    showYear: false,
    showArtists: false,
};

const LIST_TYPE_CONFIG = {
    favouriteAlbums: ALBUM_CONFIG,
    listenedAlbums: ALBUM_CONFIG,
    ratedAlbums: ALBUM_CONFIG,
    wishlistAlbums: ALBUM_CONFIG,
    favouriteArtists: ARTIST_CONFIG,
    favouritePlaylists: PLAYLIST_CONFIG,
    ratedPlaylists: PLAYLIST_CONFIG,
    reviews: { isReviews: true },
};

const UserList = ({ listType, cardTitle }) => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const token = localStorage.getItem("auth_token");

    useEffect(() => {
        let ignore = false;
        setLoading(true);
        setError("");

        const cfg = LIST_TYPE_CONFIG[listType];
        if (!cfg) {
            setError(`Unknown list type: ${listType}`);
            setLoading(false);
            return;
        }

        const fetchFunction = UserListFunction(listType);
        if (!fetchFunction) {
            setError(`Unknown list type: ${listType}`);
            setLoading(false);
            return;
        }

        fetchFunction()
            .then((response) => {
                if (!ignore) setData(response.data);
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
    }, [listType, token]);

    if (error) {
        return (
            <Alert data-testid="user-list-error">
                <Alert.Heading>Error: {error}</Alert.Heading>
            </Alert>
        );
    }

    if (loading) {
        return (
            <Spinner
                data-testid="user-list-spinner"
                animation="grow"
                variant="primary"
            />
        );
    }

    const config = LIST_TYPE_CONFIG[listType];
    if (!config) return null;

    const isReviews = Boolean(config.isReviews);

    return (
        <div data-testid="user-list">
            <Container>
                <Card className="mb-3 border-0">
                    <Card.Body>
                        <Card.Title
                            className="fs-1 ms-2 mt-3"
                            data-testid="user-list-title"
                        >
                            {cardTitle}
                        </Card.Title>
                        <Row
                            className="g-0 ms-2 mt-4"
                            style={{ rowGap: "10px", gap: "90px" }}
                        >
                            {data.map((item) => {
                                if (isReviews) {
                                    return <Review key={item.id} review={item} />;
                                }
                                const entity = item[config.itemKey];
                                return (
                                    <UserListItem
                                        key={entity.id}
                                        item={item}
                                        entity={entity}
                                        config={config}
                                    />
                                );
                            })}
                        </Row>
                    </Card.Body>
                </Card>
            </Container>
        </div>
    );
};

export default UserList;