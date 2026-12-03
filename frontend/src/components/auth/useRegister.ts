import { useMutation } from "@tanstack/react-query";
import { register } from "../../services/auth";
import axios from "axios";
import toast from "react-hot-toast";

function useRegister() {
    const { isPending, mutateAsync } = useMutation({
        mutationFn: register,
        onSuccess: (data) => {
            toast.success(data.data.message)
        },
        onError: (error) => {
            if (axios.isAxiosError(error)) {
                toast.error(error.response?.data?.message || "اطلاعات وارد شده صحیح نیست")
            }
        }
    })

    return { isPending, mutateAsync }
}

export default useRegister;