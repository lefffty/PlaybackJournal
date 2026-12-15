import AxiosInstance from "../components/AxiosInstance";


class UserService {
    profile(){
        return AxiosInstance.get("/api/users/me/");
    }

    login(data){
        return AxiosInstance.post("/api/auth/token/login/", data);
    }

    logout(){
        return AxiosInstance.post("/api/auth/token/logout/");
    }

    signup(data){
        return AxiosInstance.post("/api/users/", data);
    }

    setPassword(data){
        return AxiosInstance.post("/api/users/set_password/", data);
    }

    setAvatar(data){
        return AxiosInstance.put("/api/users/me/avatar/", data);
    }

    fetchListenedAlbums(){
        return AxiosInstance.get("/api/users/listened/albums/");
    }

    fetchFavouriteAlbums(){
        return AxiosInstance.get("/api/users/favourite/albums/");
    }

    fetchRatedAlbums(){
        return AxiosInstance.get("/api/users/rated/albums/");
    }

    fetchWishlistAlbums(){
        return AxiosInstance.get("/api/users/wishlist/albums/");
    }

    fetchFavouritePlaylists(){
        return AxiosInstance.get("/api/users/favourite/playlists/");
    }

    fetchRatedPlaylists(){
        return AxiosInstance.get("/api/users/rated/playlists/");
    }

    fetchFavouriteArtists(){
        return AxiosInstance.get("/api/users/favourite/artists/");
    }

    fetchReviews(){
        return AxiosInstance.get("http://localhost:8000/api/users/reviews/");
    }
}

const userService = new UserService();

export default userService;