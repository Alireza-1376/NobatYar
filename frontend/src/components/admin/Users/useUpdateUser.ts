import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateUser } from "../../../services/users";
import toast from "react-hot-toast";
import axios from "axios";

function useUpdateUser() {
    const queryClient = useQueryClient();
    const { isPending, mutateAsync } = useMutation({
        mutationFn: updateUser,
        onSuccess: (data) => {
            toast.success(data.data.message)
            queryClient.invalidateQueries({ queryKey: ['admin-users'] })
        },
        onError: (error) => {
            if (axios.isAxiosError(error)) {
                toast.error(error.response?.data.message)
            }
        }
    })

    return { isPending, mutateAsync }
}

export default useUpdateUser;