import { describe, expect, it, beforeEach } from "@jest/globals";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";

import Album from "./Album";
import AlbumService from "../../services/AlbumService";
// import SongService from "../../services/Song";


jest.mock("../../services/AlbumService", () => ({
  __esModule: true,
  default: {
    readAlbum: jest.fn(),
    fetchStatistics: jest.fn(),
    fetchReviews: jest.fn(),
    userAlbum: jest.fn(),
  },
}));

describe("Album component", () => {
  const mockAlbumDataResponse = {
    "id": 1,
    "name": "Led Zeppelin IV",
    "publication_date": "1971-11-08",
    "average_rating": 9.333333333333334,
    "cover": "http://localhost:8000/media/album_covers/Led_zeppelin.jpg",
    "songs": [
        {
            "id": 1,
            "name": "Black Dog",
            "duration": "00:04:54",
            "cover": "http://localhost:8000/media/album_covers/Led_zeppelin.jpg",
            "album": {
                "id": 1,
                "artists": [
                    {
                        "id": 1,
                        "username": "Led Zeppelin",
                        "avatar": "/media/artist_avatars/led_zeppelin.jpg"
                    }
                ],
                "name": "Led Zeppelin IV",
                "cover": "/media/album_covers/Led_zeppelin.jpg",
                "publication_date": "1971-11-08"
            },
            "rating": 10
        },
        {
            "id": 2,
            "name": "Rock and Roll",
            "duration": "00:03:40",
            "cover": "http://localhost:8000/media/album_covers/Led_zeppelin.jpg",
            "album": {
                "id": 1,
                "artists": [
                    {
                        "id": 1,
                        "username": "Led Zeppelin",
                        "avatar": "/media/artist_avatars/led_zeppelin.jpg"
                    }
                ],
                "name": "Led Zeppelin IV",
                "cover": "/media/album_covers/Led_zeppelin.jpg",
                "publication_date": "1971-11-08"
            },
            "rating": 9
        },
        {
            "id": 3,
            "name": "The Battle of Evermore",
            "duration": "00:05:51",
            "cover": "http://localhost:8000/media/album_covers/Led_zeppelin.jpg",
            "album": {
                "id": 1,
                "artists": [
                    {
                        "id": 1,
                        "username": "Led Zeppelin",
                        "avatar": "/media/artist_avatars/led_zeppelin.jpg"
                    }
                ],
                "name": "Led Zeppelin IV",
                "cover": "/media/album_covers/Led_zeppelin.jpg",
                "publication_date": "1971-11-08"
            },
            "rating": 9
        },
        {
            "id": 4,
            "name": "Stairway to Heaven",
            "duration": "00:08:02",
            "cover": "http://localhost:8000/media/album_covers/Led_zeppelin.jpg",
            "album": {
                "id": 1,
                "artists": [
                    {
                        "id": 1,
                        "username": "Led Zeppelin",
                        "avatar": "/media/artist_avatars/led_zeppelin.jpg"
                    }
                ],
                "name": "Led Zeppelin IV",
                "cover": "/media/album_covers/Led_zeppelin.jpg",
                "publication_date": "1971-11-08"
            },
            "rating": 10
        },
        {
            "id": 5,
            "name": "Misty Mountain Hop",
            "duration": "00:04:38",
            "cover": "http://localhost:8000/media/album_covers/Led_zeppelin.jpg",
            "album": {
                "id": 1,
                "artists": [
                    {
                        "id": 1,
                        "username": "Led Zeppelin",
                        "avatar": "/media/artist_avatars/led_zeppelin.jpg"
                    }
                ],
                "name": "Led Zeppelin IV",
                "cover": "/media/album_covers/Led_zeppelin.jpg",
                "publication_date": "1971-11-08"
            },
            "rating": 6
        },
        {
            "id": 6,
            "name": "Four Sticks",
            "duration": "00:04:44",
            "cover": "http://localhost:8000/media/album_covers/Led_zeppelin.jpg",
            "album": {
                "id": 1,
                "artists": [
                    {
                        "id": 1,
                        "username": "Led Zeppelin",
                        "avatar": "/media/artist_avatars/led_zeppelin.jpg"
                    }
                ],
                "name": "Led Zeppelin IV",
                "cover": "/media/album_covers/Led_zeppelin.jpg",
                "publication_date": "1971-11-08"
            },
            "rating": 1
        },
        {
            "id": 7,
            "name": "Going to California",
            "duration": "00:03:31",
            "cover": "http://localhost:8000/media/album_covers/Led_zeppelin.jpg",
            "album": {
                "id": 1,
                "artists": [
                    {
                        "id": 1,
                        "username": "Led Zeppelin",
                        "avatar": "/media/artist_avatars/led_zeppelin.jpg"
                    }
                ],
                "name": "Led Zeppelin IV",
                "cover": "/media/album_covers/Led_zeppelin.jpg",
                "publication_date": "1971-11-08"
            },
            "rating": 10
        },
        {
            "id": 8,
            "name": "When the Levee Breaks",
            "duration": "00:07:07",
            "cover": "http://localhost:8000/media/album_covers/Led_zeppelin.jpg",
            "album": {
                "id": 1,
                "artists": [
                    {
                        "id": 1,
                        "username": "Led Zeppelin",
                        "avatar": "/media/artist_avatars/led_zeppelin.jpg"
                    }
                ],
                "name": "Led Zeppelin IV",
                "cover": "/media/album_covers/Led_zeppelin.jpg",
                "publication_date": "1971-11-08"
            },
            "rating": 10
        }
    ],
    "artists": [
        {
            "id": 1,
            "username": "Led Zeppelin",
            "avatar": "http://localhost:8000/media/artist_avatars/led_zeppelin.jpg"
        }
    ],
    "latest_reviews": [
        {
            "id": 17,
            "title": "123",
            "text": "123",
            "type": "positive",
            "author": {
                "id": 2,
                "avatar": "/media/user_avatars/brigante_1vw3ZEA.jpg",
                "username": "admin"
            },
            "album": 1,
            "useful_count": 0,
            "not_useful_count": 0,
            "reaction": "",
            "updated_at": "2026-03-24T07:41:06.176000Z"
        },
        {
            "id": 15,
            "title": "12313",
            "text": "123123",
            "type": "positive",
            "author": {
                "id": 2,
                "avatar": "/media/user_avatars/brigante_1vw3ZEA.jpg",
                "username": "admin"
            },
            "album": 1,
            "useful_count": 0,
            "not_useful_count": 0,
            "reaction": "",
            "updated_at": "2026-03-21T15:22:25.548000Z"
        },
        {
            "id": 14,
            "title": "123",
            "text": "123",
            "type": "negative",
            "author": {
                "id": 2,
                "avatar": "/media/user_avatars/brigante_1vw3ZEA.jpg",
                "username": "admin"
            },
            "album": 1,
            "useful_count": 0,
            "not_useful_count": 0,
            "reaction": "",
            "updated_at": "2026-03-21T15:22:14.947000Z"
        },
        {
            "id": 13,
            "title": "123",
            "text": "123",
            "type": "negative",
            "author": {
                "id": 2,
                "avatar": "/media/user_avatars/brigante_1vw3ZEA.jpg",
                "username": "admin"
            },
            "album": 1,
            "useful_count": 0,
            "not_useful_count": 0,
            "reaction": "",
            "updated_at": "2026-03-21T12:12:41.777000Z"
        },
        {
            "id": 12,
            "title": "123",
            "text": "123",
            "type": "positive",
            "author": {
                "id": 2,
                "avatar": "/media/user_avatars/brigante_1vw3ZEA.jpg",
                "username": "admin"
            },
            "album": 1,
            "useful_count": 0,
            "not_useful_count": 0,
            "reaction": "",
            "updated_at": "2026-03-21T12:12:36.660000Z"
        },
        {
            "id": 11,
            "title": "123",
            "text": "123",
            "type": "negative",
            "author": {
                "id": 2,
                "avatar": "/media/user_avatars/brigante_1vw3ZEA.jpg",
                "username": "admin"
            },
            "album": 1,
            "useful_count": 0,
            "not_useful_count": 0,
            "reaction": "",
            "updated_at": "2026-03-21T12:12:32.002000Z"
        },
        {
            "id": 10,
            "title": "21",
            "text": "3123",
            "type": "negative",
            "author": {
                "id": 2,
                "avatar": "/media/user_avatars/brigante_1vw3ZEA.jpg",
                "username": "admin"
            },
            "album": 1,
            "useful_count": 0,
            "not_useful_count": 0,
            "reaction": "",
            "updated_at": "2026-03-21T12:11:08.740000Z"
        },
        {
            "id": 9,
            "title": "123",
            "text": "123",
            "type": "neutral",
            "author": {
                "id": 2,
                "avatar": "/media/user_avatars/brigante_1vw3ZEA.jpg",
                "username": "admin"
            },
            "album": 1,
            "useful_count": 0,
            "not_useful_count": 0,
            "reaction": "",
            "updated_at": "2026-03-21T12:10:55.265000Z"
        },
        {
            "id": 8,
            "title": "1233",
            "text": "123",
            "type": "positive",
            "author": {
                "id": 2,
                "avatar": "/media/user_avatars/brigante_1vw3ZEA.jpg",
                "username": "admin"
            },
            "album": 1,
            "useful_count": 1,
            "not_useful_count": 0,
            "reaction": "useful",
            "updated_at": "2026-03-21T12:08:13.254000Z"
        },
        {
            "id": 7,
            "title": "123123",
            "text": "123123",
            "type": "positive",
            "author": {
                "id": 2,
                "avatar": "/media/user_avatars/brigante_1vw3ZEA.jpg",
                "username": "admin"
            },
            "album": 1,
            "useful_count": 0,
            "not_useful_count": 1,
            "reaction": "not_useful",
            "updated_at": "2026-03-21T12:06:58.779000Z"
        }
    ],
    "genres": [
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

  const mockAlbumReviewStatisticsResponse = {
    positive: 6,
    negative: 4,
    neutral: 1,
    total: 11,
  };

  const mockAlbumReviewsResponse = [
    {
      id: 1,
      title: "Первая рецензия",
      text: "When I was 14, this went in my ears daily and the results were crudely scrawled ZoSo emblems on the desks of my high school. I proudly declared Black Dog to be my favorite song of all time to anyone who asked. I confidently asserted that Jimmy Page was not only the greatest guitarist but greatest musician who had ever lived. I could air guitar every note to the solo of Stairway (as in, I knew precisely when to \"bend\" a note and accordingly contort my face, when to stop playing, when to bring my hand higher up on the \"fretboard\" etc) and I displayed this talent many times in my friend Tyler's basement as we'd dance about the room air-guitaring in sync with each other. Once I was hanging out with some friends and a girl I liked and proudly displayed this ability in a pathetic attempt to impress her (?). I can vividly recall my voice cracking while screaming \"ZEPPELIN RUUUUULES\" at the top of my lungs while sitting in the back row at a pep rally during my freshman year of high school. I had at least four Zeppelin t-shirts, none of which fit me (I didn't realize this), and I made sure to wear at least one a week. I still have a piece of paper scotch taped to my bedroom door with the logo and four symbols on it (I leave it up to remember the old days). I frequently posted on a fansite's messageboard. It was a textbook pubescent suburban American white male lifestyle that I wouldn't have traded for anything. The thought of a few awkward teenagers all sprouting their first moustaches and reeking of B.O. in a basement air-guitaring to Stairway and mouthing every word as if they were devout Catholics reciting the Lord's Prayer almost brings a tear to my eye. That's youth, man.",
      type: "positive",
      author: {
        id: 2,
        avatar: "/media/user_avatars/brigante_1vw3ZEA.jpg",
        username: "admin",
      },
      album: 1,
      useful_count: 0,
      not_useful_count: 1,
      reaction: "",
      updated_at: "2026-03-18T14:57:07.390000Z",
    },
    {
      id: 7,
      title: "123123",
      text: "123123",
      type: "positive",
      author: {
        id: 2,
        avatar: "/media/user_avatars/brigante_1vw3ZEA.jpg",
        username: "admin",
      },
      album: 1,
      useful_count: 0,
      not_useful_count: 1,
      reaction: "",
      updated_at: "2026-03-21T12:06:58.779000Z",
    },
    {
      id: 8,
      title: "1233",
      text: "123",
      type: "positive",
      author: {
        id: 2,
        avatar: "/media/user_avatars/brigante_1vw3ZEA.jpg",
        username: "admin",
      },
      album: 1,
      useful_count: 1,
      not_useful_count: 0,
      reaction: "",
      updated_at: "2026-03-21T12:08:13.254000Z",
    },
    {
      id: 9,
      title: "123",
      text: "123",
      type: "neutral",
      author: {
        id: 2,
        avatar: "/media/user_avatars/brigante_1vw3ZEA.jpg",
        username: "admin",
      },
      album: 1,
      useful_count: 0,
      not_useful_count: 0,
      reaction: "",
      updated_at: "2026-03-21T12:10:55.265000Z",
    },
    {
      id: 10,
      title: "21",
      text: "3123",
      type: "negative",
      author: {
        id: 2,
        avatar: "/media/user_avatars/brigante_1vw3ZEA.jpg",
        username: "admin",
      },
      album: 1,
      useful_count: 0,
      not_useful_count: 0,
      reaction: "",
      updated_at: "2026-03-21T12:11:08.740000Z",
    },
    {
      id: 11,
      title: "123",
      text: "123",
      type: "negative",
      author: {
        id: 2,
        avatar: "/media/user_avatars/brigante_1vw3ZEA.jpg",
        username: "admin",
      },
      album: 1,
      useful_count: 0,
      not_useful_count: 0,
      reaction: "",
      updated_at: "2026-03-21T12:12:32.002000Z",
    },
    {
      id: 12,
      title: "123",
      text: "123",
      type: "positive",
      author: {
        id: 2,
        avatar: "/media/user_avatars/brigante_1vw3ZEA.jpg",
        username: "admin",
      },
      album: 1,
      useful_count: 0,
      not_useful_count: 0,
      reaction: "",
      updated_at: "2026-03-21T12:12:36.660000Z",
    },
    {
      id: 13,
      title: "123",
      text: "123",
      type: "negative",
      author: {
        id: 2,
        avatar: "/media/user_avatars/brigante_1vw3ZEA.jpg",
        username: "admin",
      },
      album: 1,
      useful_count: 0,
      not_useful_count: 0,
      reaction: "",
      updated_at: "2026-03-21T12:12:41.777000Z",
    },
    {
      id: 14,
      title: "123",
      text: "123",
      type: "negative",
      author: {
        id: 2,
        avatar: "/media/user_avatars/brigante_1vw3ZEA.jpg",
        username: "admin",
      },
      album: 1,
      useful_count: 0,
      not_useful_count: 0,
      reaction: "",
      updated_at: "2026-03-21T15:22:14.947000Z",
    },
    {
      id: 15,
      title: "12313",
      text: "123123",
      type: "positive",
      author: {
        id: 2,
        avatar: "/media/user_avatars/brigante_1vw3ZEA.jpg",
        username: "admin",
      },
      album: 1,
      useful_count: 0,
      not_useful_count: 0,
      reaction: "",
      updated_at: "2026-03-21T15:22:25.548000Z",
    },
    {
      id: 17,
      title: "123",
      text: "123",
      type: "positive",
      author: {
        id: 2,
        avatar: "/media/user_avatars/brigante_1vw3ZEA.jpg",
        username: "admin",
      },
      album: 1,
      useful_count: 0,
      not_useful_count: 0,
      reaction: "",
      updated_at: "2026-03-24T07:41:06.176000Z",
    },
  ];

  const mockUserAlbumDataResponse = {
    listened: true,
    favourite: true,
    rating: 10,
    wishlist: false,
  };

  const renderComponent = (props = {}) => {
    return render(
      <MemoryRouter initialEntries={["/albums/1/"]}>
        <Routes>
          <Route path="/albums/:id/" element={<Album {...props} />} />
        </Routes>
      </MemoryRouter>,
    );
  };

  beforeEach(() => {
    AlbumService.readAlbum.mockResolvedValue({ data: mockAlbumDataResponse });
    AlbumService.fetchReviews.mockResolvedValue({
      data: mockAlbumReviewsResponse,
    });
    AlbumService.fetchStatistics.mockResolvedValue({
      data: mockAlbumReviewStatisticsResponse,
    });
    AlbumService.userAlbum.mockResolvedValue({
      data: mockUserAlbumDataResponse,
    });
  });

  it("should render ReviewForm is user is authenticated", async () => {
    renderComponent();
    localStorage.setItem("auth_token", "1234");
    expect(await screen.findByTestId("review-form")).toBeInTheDocument();
  });

  it("should not render ReviewForm is user is not authenticated", () => {
    renderComponent();
    expect(screen.queryByTestId("review-form")).not.toBeInTheDocument();
  });

  it("should render alter if error happened during request", async () => {
    AlbumService.readAlbum.mockRejectedValue(new Error("Network error"));
    renderComponent();
    expect(await screen.findByTestId("album-error")).toBeInTheDocument();
  });

  it("should render spinner if request is takes too long time", () => {
    renderComponent();
    expect(screen.getByTestId("album-spinner")).toBeInTheDocument();
  });

  it("should render AlbumHeader component", async () => {
    renderComponent();
    expect(await screen.findByTestId("album-header")).toBeInTheDocument();
  });

  it("should render AlbumSongsList component", async () => {
    renderComponent();
    expect(await screen.findByTestId("album-songs-list")).toBeInTheDocument();
  });

  it("should render AlbumReviews component", async () => {
    renderComponent();
    expect(await screen.findByTestId("album-reviews")).toBeInTheDocument();
  });
});
