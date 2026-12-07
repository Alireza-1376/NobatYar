import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logout } from "../services/auth";
import toast from "react-hot-toast";
import axios from "axios";

function useLogout() {
    const queryClient = useQueryClient()
    const { mutateAsync } = useMutation({
        mutationFn: logout,
        onSuccess: (data) => {
            toast.success(data.data.message)
            queryClient.setQueryData(["user"], null)
        },
        onError: (error) => {
            if (axios.isAxiosError(error)) {
                toast.error(error.response?.data?.message || "اطلاعات وارد شده صحیح نیست")
            }
        }
    })

    return { mutateAsync }
}

export default useLogout;