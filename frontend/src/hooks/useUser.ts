import { useQuery } from "@tanstack/react-query";
import { getUser } from "../services/auth";

function useUser() {
    const { isLoading, data } = useQuery({
        queryFn: getUser,
        queryKey: ["user"]
    })

    return { isLoading, data }
}

export default useUser;