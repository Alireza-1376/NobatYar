import type { User } from "./auth";

export interface Pagination {
    totalUsers: number;
    currentPage: number;
    totalPages: number;
    limit: number;
}

export interface UsersResponse {
    message: string;
    users: User[];
    pagination: Pagination;
}

export interface DoctorsPagination {
    totalDoctors: number;
    currentPage: number;
    totalPages: number;
    limit: number;
}

export interface DoctorsResponse {
    message: string;
    doctors: User[];
    pagination: DoctorsPagination;
}

export type UpdateUserType = {
    firstName: string,
    lastName: string,
    email: string,
    phone: string
}