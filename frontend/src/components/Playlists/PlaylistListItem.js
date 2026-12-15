import { Card, Col, Row } from "react-bootstrap"
import { Link } from "react-router-dom"

const PlaylistListItem = ({playlist}) => {
    return (
        <Card
            key={playlist.id}
            className="w-75 mb-3 mx-auto playlist-card border-0"
            data-testid="playlist-list-item"
        >
            <Row className="g-0">
                <Col md={4}>
                    <Card.Img
                        src={playlist.cover}
                        style={{
                            aspectRatio: "1 / 1",
                            objectFit: "cover",
                        }}
                        data-testid="playlist-list-item-cover"
                    />
                </Col>
                <Col md={8}>
                    <Card.Body>
                        <Link
                            to={`/playlists/${playlist.id}/`}
                            className="text-decoration-none"
                        >
                            <Card.Title className="fs-2" data-testid="playlist-list-item-name">
                                {playlist.name}
                            </Card.Title>
                        </Link>
                        <Card.Text>
                            <span className="text-muted fs-4">
                                Автор:{" "}
                            </span>
                            <span className="fs-4" data-testid="playlist-list-item-username">
                                <b>@{playlist.author.username}</b>
                            </span>
                        </Card.Text>
                        <Card.Text>
                            <span className="text-muted fs-4">
                                Описание:{" "}
                            </span>
                            <span className="fs-4" data-testid="playlist-list-item-description">
                                {playlist.description}
                            </span>
                        </Card.Text>
                    </Card.Body>
                </Col>
            </Row>
        </Card>
    )
}

export default PlaylistListItem;