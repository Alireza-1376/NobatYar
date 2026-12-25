import { useMutation, useQueryClient } from "@tanstack/react-query";
import { changeCommentStatus } from "../../../services/comment";
import toast from "react-hot-toast";
import axios from "axios";

function useCommentStatus() {
    const queryClient = useQueryClient();
    const { isPending, mutateAsync: changeStatus } = useMutation({
        mutationFn: changeCommentStatus,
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
    return { isPending, changeStatus }
}

export default useCommentStatus;