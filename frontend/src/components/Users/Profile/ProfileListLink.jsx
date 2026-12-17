import { Card, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaAngleRight } from "react-icons/fa";

const ProfileListLink = ({ link, cardText, md }) => {
    return (
        <Col
            md={md}
            className="profile-collection-column"
            data-testid={`profile-list-link-col-${cardText}`}
        >
            <Card.Header className="profile-collection-tile">
                <div className="d-flex align-items-end">
                    <Link
                        to={link}
                        className="profile-collection-link"
                        data-testid={`profile-list-link-${cardText}`}
                    >
                        <span>{cardText}</span>
                        <FaAngleRight
                            aria-hidden="true"
                        />
                    </Link>
                </div>
            </Card.Header>
        </Col>
    );
};

export default ProfileListLink;