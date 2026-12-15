import {beforeEach, describe, expect, it} from "@jest/globals";
import "@testing-library/jest-dom";
import {render, screen} from "@testing-library/react";
import {MemoryRouter} from "react-router-dom";

import Albums from "./Albums";
import AlbumService from '../../services/AlbumService';

jest.mock('../../services/AlbumService', () => ({
    __esModule: true,
    default: {
        readAlbums: jest.fn(),
    },
}));

describe("Albums component", () => {
    const mockAlbums = {
        results: [
            {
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
            },
        ]
    }

    const renderComponent = (props = {}) => {
        return render(
            <MemoryRouter>
                <Albums
                    {...props}
                />
            </MemoryRouter>
        )
    }

    beforeEach(() => {
        AlbumService.readAlbums.mockResolvedValue({
            data: mockAlbums,
        })
    })

    it("should render alert if error happened during request", async () => {
        AlbumService.readAlbums.mockRejectedValue(new Error("Network error"));
        renderComponent();
        expect(await screen.findByTestId("albums-error")).toBeInTheDocument();
    });

    it("should render spinner if request takes too long", () => {
        renderComponent();
        expect(screen.getByTestId("albums-spinner")).toBeInTheDocument();
    });

    it("should correctly render pagination components", async () => {
        renderComponent();
        expect(await screen.findAllByTestId("pagination")).toHaveLength(2);
    });

    it("should correctly render albums components", async () => {
        renderComponent();
        expect(await screen.findAllByTestId("album-list-item")).toHaveLength(1);
    });
});