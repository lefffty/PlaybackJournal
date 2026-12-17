import { Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaAngleRight } from "react-icons/fa";

import "./ItemGrid.css";

const ItemGrid = ({ urlPathName, itemsName, itemId, items, urlPath, kind }) => {
    const isArtist = urlPath === "artists";
    const borderRadius = isArtist ? "50%" : "5%";
    const imageKey = isArtist ? "avatar" : "cover";
    const nameKey = isArtist ? "username" : "name";
    const seeAllPath = `/${urlPathName}/${itemId}/${kind}/`;

    return (
        <Card className="item-grid" data-testid={`item-grid-${kind}`}>
            <Card.Body className="item-grid__body">
                <h2 className="item-grid__title">
                    <Link to={seeAllPath} className="item-grid__see-all">
                        {itemsName}
                        <FaAngleRight className="item-grid__see-all-arrow" />
                    </Link>
                </h2>

                {items.length === 0 ? (
                    <div className="item-grid__empty">
                        <p className="item-grid__empty-text">
                            Здесь пока ничего нет
                        </p>
                    </div>
                ) : (
                    <div className="item-grid__grid">
                        {items.map((item) => (
                            <Link
                                key={item.id}
                                to={`/${urlPath}/${item.id}/`}
                                className="item-grid__item"
                                data-testid="item-grid-item"
                            >
                                <div
                                    className="item-grid__cover-wrap"
                                    style={{ borderRadius }}
                                >
                                    <img
                                        src={item[imageKey]}
                                        alt=""
                                        className="item-grid__cover"
                                    />
                                </div>
                                <span className="item-grid__name">
                                    {item[nameKey]}
                                </span>
                            </Link>
                        ))}
                    </div>
                )}
            </Card.Body>
        </Card>
    );
};

export default ItemGrid;