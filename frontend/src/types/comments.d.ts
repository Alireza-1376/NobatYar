import type { Pagination } from "./admin";
import type { User } from "./auth";

export interface Comment {
    _id: string;
    user: User;
    doctor: string;
    text: string;
    parent: string | null;
    isActive: boolean;
    createdAt: string;
}

export interface CommentsType {
    message: string;
    comments: Comment[];
    pagination: Pagination;
}