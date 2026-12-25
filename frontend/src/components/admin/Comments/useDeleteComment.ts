import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteComment } from "../../../services/comment";
import toast from "react-hot-toast";
import axios from "axios";

function useDeleteComment() {
    const queryClient = useQueryClient();
    const { isPending, mutateAsync } = useMutation({
        mutationFn: deleteComment,
        onSuccess: (data) => {
            toast.success(data.data.message)
            queryClient.invalidateQueries({ queryKey: ['comments'] })
        },
        onError: (error) => {
            if (axios.isAxiosError(error)) {
                toast.error(error.response?.data.message)
            }
        }
    })

    return { isPending, mutateAsync }
}

export default useDeleteComment;