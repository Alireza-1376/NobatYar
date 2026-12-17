import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";
import { updateUserStatus } from "../../../services/users";

function useUpdateUserStatus() {
    const queryClient = useQueryClient();

    const { isPending, mutateAsync } = useMutation({
        mutationFn: updateUserStatus,
        onSuccess: (data) => {
            toast.success(data.data.message);
            queryClient.invalidateQueries({ queryKey: ["admin-users"] });
        },
        onError: (error) => {
            if (axios.isAxiosError(error)) {
                toast.error(error.response?.data.message);
            }
        },
    });

    return { isPending, mutateAsync };
}

export default useUpdateUserStatus;
