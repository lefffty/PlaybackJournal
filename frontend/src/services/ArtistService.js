import AxiosInstance from "../components/AxiosInstance";

class ArtistService{
    readArtists(page = 1){
        return AxiosInstance.get(`/api/artists/?page=${page}`);
    }

    readArtist(id){
        return AxiosInstance.get(`/api/artists/${id}/`);
    }

    readDiscography(id){
        return AxiosInstance.get(`/api/artists/${id}/discography/`);
    }

    readSimilar(id) {
        return AxiosInstance.get(`/api/artists/${id}/similar/`);
    }

    userArtist(id){
        return AxiosInstance.get(`/api/artists/${id}/favourite/`);
    }

    toggleFavouriteArtist(id){
        return AxiosInstance.post(`/api/artists/${id}/favourite/`);
    }

    untoggleFavouriteArtist(id){
        return AxiosInstance.delete(`/api/artists/${id}/favourite/`);
    }
}

const artistService = new ArtistService();

export default artistService;