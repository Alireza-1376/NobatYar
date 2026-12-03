import type { RegisterType } from "../types/auth";
import http from "./httpServices";

export function register(data: RegisterType) {
    return http.post("/auth/register", data).then((data)=>data)
}