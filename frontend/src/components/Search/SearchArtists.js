import { Card, Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";


const SearchArtists = ({data}) => {
    return (
        <>
          <h3>Исполнители</h3>
          {data.artists.map((artist) => {
            return (
              <Card className="mb-3 w-50">
                <Row className="g-0">
                  <Col md={4} className="d-flex">
                    <Card.Img src={artist.avatar} />
                  </Col>
                  <Col md={8}>
                    <Card.Body>
                      <Link
                        to={`/artists/${artist.id}/`}
                        className="text-decoration-none"
                      >
                        <Card.Title>{artist.username}</Card.Title>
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

export default SearchArtists;