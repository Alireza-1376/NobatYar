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

export type VerifyResetCodeType = {
    email: string
    code: string
}

export type ResetPasswordType = {
    password: string,
    confirmPassword: string
}


export interface UserType {
    message: string,
    user: {
        _id: string;
        firstName: string;
        lastName: string;
        phone: string;
        email?: string;
        role: "patient" | "doctor" | "admin";
        specialty: string | null;
        medicalSystemCode: string | null;
        clinicName: string | null;
        clinicAddress: string | null;
        city: string | null;
        biography: string | null;
        cooperationStatus:
        | "not_requested"
        | "pending"
        | "approved"
        | "rejected"
        | "revoked";
        rejectionReason: string | null;
        isActive: boolean;
        resetPasswordCode: string | null;
        resetPasswordExpires: string | null;
        resetPasswordVerified: boolean;
        createdAt: string;
        updatedAt: string;
    }
}
