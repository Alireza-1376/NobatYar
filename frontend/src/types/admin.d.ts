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