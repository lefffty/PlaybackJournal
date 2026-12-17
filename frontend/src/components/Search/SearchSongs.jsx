import { Card, Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";


const SearchSongs = ({data}) => {
    return (
        <>
            <h3>Песни</h3>
            {data.songs.map((song) => {
            return (
                <Card className="mb-3 w-50">
                <Row className="g-0">
                    <Col md={8}>
                    <Card.Body>
                        <Link
                        to={`/songs/${song.id}/`}
                        className="text-decoration-none"
                        >
                        <Card.Title>{song.name}</Card.Title>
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

export default SearchSongs;