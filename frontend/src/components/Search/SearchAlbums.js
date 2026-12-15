import { Card, Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";


const SearchAlbums = ({data}) => {
    return (
        <>
          <h3>Альбомы</h3>
          {data.albums.map((album) => {
            return (
              <Card className="mb-3 w-50">
                <Row className="g-0">
                  <Col md={4} className="d-flex">
                    <Card.Img src={album.cover} />
                  </Col>
                  <Col md={8}>
                    <Card.Body>
                      <Link
                        to={`/albums/${album.id}/`}
                        className="text-decoration-none"
                      >
                        <Card.Title>{album.name}</Card.Title>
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

export default SearchAlbums;