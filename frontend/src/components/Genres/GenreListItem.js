import { Card } from "react-bootstrap"
import { Link } from "react-router-dom"


const GenreListItem = ({genre}) => {
    return (
        <Card data-testid="genre-list-item" key={genre.id} className="w-75 mb-3 mx-auto border-0 genre-card">
            <Card.Body>
                <Card.Title>
                    <Link
                        to={`/genres/${genre.id}/`}
                        className="text-decoration-none"
                    >
                        {genre.name}
                    </Link>
                </Card.Title>
                <Card.Text>{genre.description}</Card.Text>
            </Card.Body>
        </Card>
    )
}

export default GenreListItem;