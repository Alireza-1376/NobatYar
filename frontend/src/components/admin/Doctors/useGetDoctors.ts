import { useLocation } from "react-router-dom";
import { getDoctors } from "../../../services/users";
import { useQuery } from "@tanstack/react-query";

function useGetDoctors() {
    const location = useLocation();
    const params = Object.fromEntries(new URLSearchParams(location.search));

    const { data } = useQuery({
        queryFn: () => getDoctors({ qs: location.search }),
        queryKey: ["admin-doctors", params],
    });

    return {
        doctors: data?.data.doctors ?? [],
        pagination: data?.data.pagination,
    };
}

export default useGetDoctors;
