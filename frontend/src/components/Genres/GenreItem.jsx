import { FaTag, FaInfoCircle } from "react-icons/fa";

import HeartIcon from "../Common/HeartIcon/HeartIcon";

const GenreItem = ({
    genre,
    isAuthenticated,
    userGenreData,
    onFavouriteClick,
}) => {
    const descriptionText = genre.description?.trim();

    return (
        <div className="genre-header" data-testid="genre-header">
            <div className="genre-header__body">
                <div className="genre-header__title-row">
                    <div className="genre-header__title-wrap">
                        <span className="genre-header__icon">
                            <FaTag />
                        </span>
                        <h1
                            className="genre-header__title"
                            data-testid="genre-name"
                        >
                            {genre.name}
                        </h1>
                    </div>
                    {isAuthenticated && (
                        <div className="genre-header__favourite">
                            <HeartIcon
                                initialValue={userGenreData.favourite}
                                onClick={onFavouriteClick}
                            />
                        </div>
                    )}
                </div>

                <div className="genre-header__meta">
                    <div className="genre-meta-row">
                        <FaInfoCircle className="genre-meta-row__icon" />
                        <span className="genre-meta-row__label">Описание</span>
                        <span
                            className={`genre-meta-row__value genre-description ${
                                !descriptionText
                                    ? "genre-description--empty"
                                    : ""
                            }`}
                            data-testid="genre-description"
                        >
                            {descriptionText || "Описания пока нет"}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GenreItem;