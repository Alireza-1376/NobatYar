import type { CommentsType } from "../types/comments";
import http from "./httpServices";

export function getAllComments({qs}:{qs:string}) {
    return http.get<CommentsType>(`/admin/comments${qs}`)
}

export function changeCommentStatus({ id }: { id: string }) {
    return http.put(`/admin/comments/status/${id}`)
}

export function deleteComment({ id }: { id: string }) {
    return http.delete(`/admin/comments/delete/${id}`)
}