import { useQuery } from "@tanstack/react-query";
import { getAllComments } from "../../../services/comment";

function useGetAllComments() {
    const { isLoading, data } = useQuery({
        queryFn: getAllComments,
        queryKey: ["comments"]
    })

    const comments = data?.data.comments || []

    return { isLoading, comments }
}

export default useGetAllComments;