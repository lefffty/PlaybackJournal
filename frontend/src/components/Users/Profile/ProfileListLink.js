import { Card, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaAngleRight } from "react-icons/fa";

const ProfileListLink = ({ link, cardText, md }) => {
    return (
        <Col md={md} data-testid={`profile-list-link-col-${cardText}`}>
            <Card.Header className="fs-4">
                <div className="d-flex align-items-end">
                    <Link
                        to={link}
                        className="text-decoration-none d-flex align-items-center"
                        data-testid={`profile-list-link-${cardText}`}
                    >
                        <span
                            className="mb-0 me-2"
                            style={{ color: "black", textAlign: "center" }}
                        >
                            <b>{cardText}</b>
                        </span>
                        <FaAngleRight
                            className="hover-shift"
                            style={{ color: "black" }}
                            aria-hidden="true"
                        />
                    </Link>
                </div>
            </Card.Header>
        </Col>
    );
};

export default ProfileListLink;