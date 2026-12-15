import { Card, ListGroup, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

const PlaylistSongsList = ({ songs }) => {
    return (
        <Card data-testid="playlist-songs-list" className="border-0">
            <Card.Body>
                <ListGroup variant="flush">
                    <Card.Title>Список песен:</Card.Title>
                    {songs.map((song, index) => (
                        <ListGroup.Item
                            key={song.id}
                            className="px-0"
                            data-testid="playlist-song-item"
                        >
                            <Row>
                                <Col xs={1} className="text-muted fs-5">
                                    {index + 1}
                                </Col>
                                <Col xs={8} className="fs-5">
                                    <Link
                                        to={`/songs/${song.id}/`}
                                        className="text-decoration-none"
                                    >
                                        {song.name}
                                    </Link>
                                </Col>
                                <Col xs={3} className="text-end fs-5">
                                    {song.duration}
                                </Col>
                            </Row>
                        </ListGroup.Item>
                    ))}
                </ListGroup>
            </Card.Body>
        </Card>
    );
};

export default PlaylistSongsList;