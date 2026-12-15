import { Card, Col, Row } from "react-bootstrap"
import { Link } from "react-router-dom"
import "../Common/ContentListItem.css"

const PlaylistListItem = ({playlist}) => {
    return (
        <Card
            key={playlist.id}
            className="content-list-card playlist-list-card mb-3 mx-auto playlist-card"
            data-testid="playlist-list-item"
        >
            <Row className="g-0 align-items-stretch">
                <Col xs={12} md={4}>
                    <Card.Img
                        src={playlist.cover}
                        alt={`${playlist.name} playlist cover`}
                        className="playlist-list-cover"
                        data-testid="playlist-list-item-cover"
                    />
                </Col>
                <Col xs={12} md={8}>
                    <Card.Body className="playlist-list-body">
                        <Link
                            to={`/playlists/${playlist.id}/`}
                            className="text-decoration-none"
                        >
                            <Card.Title className="playlist-list-title" data-testid="playlist-list-item-name">
                                {playlist.name}
                            </Card.Title>
                        </Link>
                        <Card.Text className="playlist-list-meta">
                            <span className="playlist-list-label">
                                Автор:{" "}
                            </span>
                            <span data-testid="playlist-list-item-username">
                                <b>@{playlist.author.username}</b>
                            </span>
                        </Card.Text>
                        <Card.Text className="playlist-list-meta">
                            <span className="playlist-list-label">
                                Описание:{" "}
                            </span>
                            <span data-testid="playlist-list-item-description">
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