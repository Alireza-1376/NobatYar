import type { ForgotPasswordType, LoginType, RegisterType } from "../types/auth";
import http from "./httpServices";

export function register(data: RegisterType) {
    return http.post("/auth/register", data)
}

export function login(data: LoginType) {
    return http.post("/auth/login", data)
}

export function forgetPassword(data: ForgotPasswordType) {
    return http.post("/auth/forget-password", data)
}