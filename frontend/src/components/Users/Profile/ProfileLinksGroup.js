import { Card, Row } from "react-bootstrap";

import ProfileListLink from "./ProfileListLink";

const ProfileLinksGroup = ({ groupHeader, cardsTexts, links, mds }) => {
    return (
        <Row className="g-0" data-testid="profile-links-group">
            <Card.Header data-testid="profile-links-group-header">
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