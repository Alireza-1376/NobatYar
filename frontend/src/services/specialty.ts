import type { Specialties, Specialty } from "../types/specialty";
import http from "./httpServices";

export function getSpecialties() {
    return http.get<Specialties>("/admin/specialties").then(data => data.data)
}

export function addSpecialty(data: Specialty) {
    return http.post("/admin/specialties", data)
}

export function editSpecialty({ data, id }: { data: Specialty, id: string }) {
    return http.put(`/admin/specialties/${id}`, data)
}

export function deleteSpecialty({ id }: { id: string }) {
    return http.delete(`/admin/specialties/${id}`)
}