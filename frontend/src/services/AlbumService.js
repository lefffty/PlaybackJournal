import AxiosInstance from "../components/AxiosInstance";


class AlbumService{
    readAlbums(page = 1){
        return AxiosInstance.get(`/api/albums/?page=${page}`);
    }

    readAlbum(id){
        return AxiosInstance.get(`/api/albums/${id}/`);
    }

    rateAlbum(id, data){
        return AxiosInstance.post(`/api/albums/${id}/rated/`, data);
    }

    toggleListenedAlbum(id){
        return AxiosInstance.post(`/api/albums/${id}/listened/`);
    }

    untoggleListenedAlbum(id){
        return AxiosInstance.delete(`/api/albums/${id}/listened/`);
    }

    toggleFavouriteAlbum(id){
        return AxiosInstance.post(`/api/albums/${id}/favourite/`);
    }

    untoggleFavouriteAlbum(id){
        return AxiosInstance.delete(`/api/albums/${id}/favourite/`);        
    }

    toggleWishlistAlbum(id){
        return AxiosInstance.post(`/api/albums/${id}/wishlist/`)
    }

    untoggleWishlistAlbum(id){
        return AxiosInstance.delete(`/api/albums/${id}/wishlist/`)
    }

    userAlbum(id){
        return AxiosInstance.get(`/api/albums/${id}/status/`)
    }

    fetchStatistics(id){
        return AxiosInstance.get(`/api/albums/${id}/statistics/`);
    }

    fetchReviews(id){
        return AxiosInstance.get(`/api/albums/${id}/reviews/`);
    }
}

const albumService = new AlbumService();

export default albumService;