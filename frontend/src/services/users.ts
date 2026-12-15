import type { UsersResponse } from "../types/admin";
import http from "./httpServices";

export function getUsers({ qs }: { qs: string }) {
    return http.get<UsersResponse>(`/admin/users${qs}`)
}