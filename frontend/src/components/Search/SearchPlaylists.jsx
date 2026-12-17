import { Card, Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";


const SearchPlaylists = ({data}) => {
    return (
        <>
            <h3>Плейлисты</h3>
            {data.playlists.map((playlist) => {
            return (
                <Card className="mb-3 w-50">
                <Row className="g-0">
                    <Col md={4} className="d-flex">
                    <Card.Img src={playlist.cover} />
                    </Col>
                    <Col md={8}>
                    <Card.Body>
                        <Link
                        to={`/albums/${playlist.id}/`}
                        className="text-decoration-none"
                        >
                        <Card.Title>{playlist.name}</Card.Title>
                        </Link>
                    </Card.Body>
                    </Col>
                </Row>
                </Card>
            );
            })}
        </>
    )
}

export default SearchPlaylists;