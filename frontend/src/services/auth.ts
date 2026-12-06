import type { ForgotPasswordType, LoginType, RegisterType, ResetPasswordType, VerifyResetCodeType } from "../types/auth";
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

export function verifyResetCode(data: VerifyResetCodeType) {
    return http.post("/auth/verify-code", data)
}

export function resetPassword(data: ResetPasswordType) {
    return http.post("/auth/reset-password", data)
}



