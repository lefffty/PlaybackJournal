import { useCallback, useEffect, useState } from "react";

const MIN_PAGE = 1;
const DEFAULT_ITEMS_PER_PAGE = 10;

export const usePaginatedFetch = (
    fetchFn,
    itemsPerPage = DEFAULT_ITEMS_PER_PAGE
) => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [currentPage, setCurrentPage] = useState(MIN_PAGE);
    const [nextPage, setNextPage] = useState(null);
    const [previousPage, setPreviousPage] = useState(null);
    const [maxPage, setMaxPage] = useState(null);

    useEffect(() => {
        let ignore = false;
        setLoading(true);
        setError("");

        fetchFn(currentPage)
            .then((response) => {
                if (ignore) return;
                setItems(response.data.results);
                setPreviousPage(response.data.previous);
                setNextPage(response.data.next);
                setMaxPage(Math.ceil(response.data.count / itemsPerPage));
            })
            .catch((e) => {
                if (!ignore) setError(e.toString());
            })
            .finally(() => {
                if (!ignore) setLoading(false);
            });

        return () => {
            ignore = true;
        };
    }, [currentPage, fetchFn, itemsPerPage]);

    const onNextPageClick = useCallback(() => {
        setCurrentPage((p) => p + 1);
    }, []);

    const onPreviousPageClick = useCallback(() => {
        setCurrentPage((p) => p - 1);
    }, []);

    const onFirstPageClick = useCallback(() => {
        setCurrentPage(MIN_PAGE);
    }, []);

    const onLastPageClick = useCallback(() => {
        if (maxPage != null) setCurrentPage(maxPage);
    }, [maxPage]);

    return {
        items,
        loading,
        error,
        currentPage,
        nextPage,
        previousPage,
        maxPage,
        minPage: MIN_PAGE,
        onNextPageClick,
        onPreviousPageClick,
        onFirstPageClick,
        onLastPageClick,
    };
};