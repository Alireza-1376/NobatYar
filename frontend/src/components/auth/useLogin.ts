import { useMutation } from "@tanstack/react-query";
import { login } from "../../services/auth";
import axios from "axios";
import toast from "react-hot-toast";

function useLogin() {
    const { isPending, mutateAsync } = useMutation({
        mutationFn: login,
        onSuccess: (data) => {
            toast.success(data.data.message)
        },
        onError: (error) => {
            if (axios.isAxiosError(error)) {
                toast.error(error.response?.data.message || "اطلاعات وارد شده صحیح نیست")
            }
        }
    })

    return { isPending, mutateAsync }
}

export default useLogin;