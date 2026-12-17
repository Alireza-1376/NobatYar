import { useQuery } from "@tanstack/react-query";
import { getUsers } from "../../../services/users";
import { useLocation } from "react-router-dom";

function useGetUsers() {
    const location = useLocation();
    const params = Object.fromEntries(new URLSearchParams(location.search));
    const { isLoading, data } = useQuery({
        queryFn: () => getUsers({ qs: location.search }),
        queryKey: ["admin-users", params]
    })
    const users = data?.data.users || []
    const pagination = data?.data.pagination

    return { isLoading, users, pagination }
}

export default useGetUsers;