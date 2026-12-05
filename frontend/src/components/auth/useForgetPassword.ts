import { useMutation } from "@tanstack/react-query";
import { forgetPassword } from "../../services/auth";
import toast from "react-hot-toast";
import axios from "axios";

function useForgetPassword() {
    const { isPending, mutateAsync } = useMutation({
        mutationFn: forgetPassword,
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

export default useForgetPassword;