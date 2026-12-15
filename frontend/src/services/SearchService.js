import AxiosInstance from "../components/AxiosInstance";

class SearchService {
    search(data){
        return AxiosInstance.get(`/api/search/`, {params: data });
    }
}

const searchService = new SearchService();

export default searchService;