import { Card, Col, Row } from "react-bootstrap"
import HeartIcon from "../Common/HeartIcon/HeartIcon"

const GenreItem = ({genre, isAuthenticated, userGenreData, onFavouriteClick}) => {
    return (
        <Row md={2}>
            <Col md={9}>
                <Card.Title className="fs-2">
                    {genre.name}
                </Card.Title>
                <Card.Text className="fs-4">
                    {genre.description != null && genre.description !== ''
                        ? (
                            <>
                                {genre.description}
                            </>
                        )
                        : (
                            <>
                                <div className="ms-3">
                                    Описания пока нет
                                </div>
                            </>
                        )
                    }
                </Card.Text>
            </Col>
            <Col md={2}>
                {isAuthenticated && (
                        <>
                            <HeartIcon initialValue={userGenreData.favourite} onClick={onFavouriteClick}/>
                        </>
                    )
                }
            </Col>
        </Row>
    )
}

export default GenreItem;