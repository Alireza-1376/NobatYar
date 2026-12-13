import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addSpecialty } from "../../../services/specialty";
import axios from "axios";
import toast from "react-hot-toast";

function useAddSpecialty() {
    const queryClient = useQueryClient()
    const { isPending : isAdd, mutateAsync: add } = useMutation({
        mutationFn: addSpecialty,
        onSuccess: (data) => {
            toast.success(data.data.message)
            queryClient.invalidateQueries({ queryKey: ['specialties'] })
        },
        onError: (error) => {
            if (axios.isAxiosError(error)) {
                toast.error(error.response?.data.message)
            }
        }
    })

    return { isAdd, add }
}

export default useAddSpecialty;