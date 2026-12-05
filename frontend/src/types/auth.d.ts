export type RegisterType = {
    firstName: string,
    lastName: string,
    phone: string,
    email: string,
    password: string,
    confirmPassword: string
}

export type LoginType = {
    identifier: string,
    password: string
}

export type ForgotPasswordType = {
    email: string
}