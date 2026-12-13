import { useMutation, useQueryClient } from "@tanstack/react-query";
import { editSpecialty } from "../../../services/specialty";
import toast from "react-hot-toast";
import axios from "axios";

function useEditSpecialty() {
    const queryClient = useQueryClient()
    const { isPending: isEdit, mutateAsync: edit } = useMutation({
        mutationFn: editSpecialty,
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

    return { isEdit, edit }
}

export default useEditSpecialty