import { Card } from "react-bootstrap"
import { Link } from "react-router-dom"
import "../Common/ContentListItem.css"


const GenreListItem = ({genre}) => {
    return (
        <Card
            data-testid="genre-list-item"
            key={genre.id}
            className="content-list-card genre-list-card mb-3 mx-auto genre-card"
        >
            <Card.Body className="p-4 p-md-5">
                <Card.Title className="genre-list-title">
                    <Link
                        to={`/genres/${genre.id}/`}
                        className="text-decoration-none"
                    >
                        {genre.name}
                    </Link>
                </Card.Title>
                <Card.Text className="genre-list-description">{genre.description}</Card.Text>
            </Card.Body>
        </Card>
    )
}

export default GenreListItem;