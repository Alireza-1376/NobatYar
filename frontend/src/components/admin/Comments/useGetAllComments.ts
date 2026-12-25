import { useQuery } from "@tanstack/react-query";
import { getAllComments } from "../../../services/comment";
import { useLocation } from "react-router-dom";

function useGetAllComments() {
    const location = useLocation();
    const params = Object.fromEntries(new URLSearchParams(location.search))
    const { isLoading, data } = useQuery({
        queryFn: () => getAllComments({ qs: location.search }),
        queryKey: ["comments", params]
    })

    const comments = data?.data.comments || [];
    const pagination = data?.data.pagination;

    return { isLoading, comments, pagination }
}

export default useGetAllComments;