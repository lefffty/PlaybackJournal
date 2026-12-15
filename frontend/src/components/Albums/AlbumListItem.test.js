import {describe, expect, it} from "@jest/globals";
import "@testing-library/jest-dom";
import {render, screen} from "@testing-library/react";
import {MemoryRouter} from "react-router-dom";

import AlbumListItem from "./AlbumListItem";


describe("AlbumListItem component", () => {
    const album = {
        id: 1,
        name: "Led Zeppelin IV",
        publication_date: "1971-11-08",
        cover: "http://localhost:8000/media/album_covers/Led_zeppelin.jpg",
        artists: [
            {
                "id": 1,
                "username": "Led Zeppelin",
                "avatar": "http://localhost:8000/media/artist_avatars/led_zeppelin.jpg"
            }
        ],
        genres: [
            {
                "id": 1,
                "description": "Хард-рок или хеви-рок  — жанр рок-музыки, характеризующийся выделенной ролью ритм-секции, главным образом бас-гитары и ударных инструментов. Композиции этого жанра часто построены на риффах в фигурах с размером 4/4.",
                "name": "Хард-рок"
            },
            {
                "id": 2,
                "description": "Блюз-рок — гибридный музыкальный жанр, разновидность рок-музыки, объединяющий элементы стилей блюз и рок. Основу блюз-рокового звучания составляют электрогитара, бас-гитара и ударная установка, причём звук электрогитары подвергается искажению «овердрайв», обычно с помощью лампового гитарного усилителя.",
                "name": "Блюз-рок"
            },
            {
                "id": 3,
                "description": "Фолк-рок — это музыкальный жанр, сочетающий элементы народной музыки (фолка) и рок-музыки. Он возник в середине 1960-х годов, когда музыканты начали экспериментировать, объединяя акустические инструменты и традиционные мелодии с электрическими гитарами, ударными и рок-н-ролльной энергетикой.",
                "name": "Фолк-рок"
            }
        ]
    };

    const renderComponent = (props = {}) => {
        return render(
            <MemoryRouter>
                <AlbumListItem
                    album={album}
                    {...props}
                />
            </MemoryRouter>
        )
    };

    it("should correctly render album cover", () => {
        renderComponent();
        expect(screen.getByTestId("album-list-item-cover")).toBeInTheDocument();
    });

    it("should correctly render album title", () => {
        renderComponent();
        expect(screen.getByTestId("album-list-item-title")).toBeInTheDocument();
    });

    it("should correctly render album artists", () => {
        renderComponent();
        expect(screen.getByTestId("album-list-item-artists")).toBeInTheDocument();
    });

    it("should correctly render album genres", () => {
        renderComponent();
        expect(screen.getByTestId("album-list-item-genres")).toBeInTheDocument();
    });

    it("should correctly render album publication-date", () => {
        renderComponent();
        expect(screen.getByTestId("album-list-item-publication-date")).toBeInTheDocument();
    });
});