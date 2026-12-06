import { useMutation } from "@tanstack/react-query";
import { resetPassword } from "../../services/auth";
import toast from "react-hot-toast";
import axios from "axios";

function useResetPassword() {
    const { isPending, mutateAsync } = useMutation({
        mutationFn: resetPassword,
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

export default useResetPassword;