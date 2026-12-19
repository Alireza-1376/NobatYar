import type { CommentsType } from "../types/comments";
import http from "./httpServices";

export function getAllComments(){
    return http.get<CommentsType>("/admin/comments")
}