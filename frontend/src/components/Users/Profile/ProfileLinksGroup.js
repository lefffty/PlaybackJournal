import { Card, Row } from "react-bootstrap";

import ProfileListLink from "./ProfileListLink";

const ProfileLinksGroup = ({ groupHeader, cardsTexts, links, mds }) => {
    return (
        <Row className="profile-links-group g-2" data-testid="profile-links-group">
            <Card.Header
                className="profile-links-group-header"
                data-testid="profile-links-group-header"
            >
                {groupHeader}
            </Card.Header>
            {links.map((link, index) => (
                <ProfileListLink
                    key={`${groupHeader}-${link}`}
                    cardText={cardsTexts[index]}
                    link={link}
                    md={mds[index]}
                />
            ))}
        </Row>
    );
};

export default ProfileLinksGroup;