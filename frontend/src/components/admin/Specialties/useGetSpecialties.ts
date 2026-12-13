import { useQuery } from "@tanstack/react-query";
import { getSpecialties } from "../../../services/specialty";

function useGetSpecialties() {
    const { isLoading, data: specialties } = useQuery({
        queryFn: getSpecialties,
        queryKey: ["specialties"]
    })
    
    return {
        isLoading,
        specialties: specialties?.specialties ?? []
    };
}

export default useGetSpecialties;