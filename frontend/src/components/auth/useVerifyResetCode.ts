import { useMutation } from "@tanstack/react-query";
import { verifyResetCode } from "../../services/auth";
import toast from "react-hot-toast";
import axios from "axios";

function useVerifyResetCode() {
    const { isPending, mutateAsync : verifyCode } = useMutation({
        mutationFn: verifyResetCode,
        onSuccess: (data) => {
            toast.success(data.data.message)
        },
        onError: (error) => {
            if (axios.isAxiosError(error)) {
                toast.error(error.response?.data.message || "اطلاعات وارد شده صحیح نیست")
            }
        }
    })

    return { isPending, verifyCode }
}

export default useVerifyResetCode;