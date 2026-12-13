import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteSpecialty } from "../../../services/specialty";
import toast from "react-hot-toast";
import axios from "axios";

function useDeleteSpecialty() {
    const queryClient = useQueryClient();
    const { isPending, mutateAsync } = useMutation({
        mutationFn: deleteSpecialty,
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

    return { isPending, mutateAsync }
}

export default useDeleteSpecialty;