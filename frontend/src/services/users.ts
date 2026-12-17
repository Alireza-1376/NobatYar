import type { DoctorsResponse, UpdateUserType, UsersResponse } from "../types/admin";
import http from "./httpServices";

export function getUsers({ qs }: { qs: string }) {
    return http.get<UsersResponse>(`/admin/users${qs}`)
}

export function getDoctors({ qs }: { qs: string }) {
    return http.get<DoctorsResponse>(`/admin/doctors${qs}`)
}

export function updateUser({ data, id }: { data: UpdateUserType, id: string }) {
    return http.put(`/admin/users/${id}`, data)
}

export function deleteUser({ id }: { id: string }) {
    return http.delete(`/admin/users/${id}`)
}

export function updateUserStatus({ id, isActive }: { id: string; isActive: boolean }) {
    return http.put(`/admin/users/${id}/status`, { isActive: isActive });
}