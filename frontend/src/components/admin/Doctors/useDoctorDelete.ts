import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCooperation } from "../../../services/users";
import toast from "react-hot-toast";
import axios from "axios";

function useDoctorDelete() {
    const queryClient = useQueryClient();
    const { isPending, mutateAsync } = useMutation({
        mutationFn: deleteCooperation,
        onSuccess: (data) => {
            toast.success(data.data.message)
            queryClient.invalidateQueries({ queryKey: ["admin-doctors"] })
        },
        onError: (error) => {
            if (axios.isAxiosError(error)) {
                toast.error(error.response?.data.message)
            }
        }
    })

    return { isPending, mutateAsync };
}

export default useDoctorDelete;