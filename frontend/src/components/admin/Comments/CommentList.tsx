import { FiMessageSquare, FiTrash2 } from "react-icons/fi";
import type { Comment } from "../../../types/comments";
import { TfiExchangeVertical } from "react-icons/tfi";
import CommentStatusModal from "./CommentStatusModal";
import { useState } from "react";
import CommentDeleteModal from "./CommentDeleteModal";
import shortenText from "../../../utils/shortText";

interface Props {
    comments: Comment[];
}

function CommentList({ comments }: Props) {
    const [statusComment, setStatusComment] = useState<Comment | null>(null);
    const [deleteComment, setDeleteComment] = useState<Comment | null>(null);
    const actionButtonClass = "w-9 h-9 flex items-center justify-center cursor-pointer rounded-lg transition";


    return (
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">

            <div className="overflow-x-auto">
                <table className="w-full min-w-212.5 text-right">
                    <thead className="bg-gray-50 text-gray-500 text-xs sm:text-sm">
                        <tr>
                            <th className="px-4 py-4 text-center font-medium">
                                متن دیدگاه
                            </th>

                            <th className="px-4 py-4 text-center font-medium">
                                نویسنده
                            </th>

                            <th className="px-4 py-4 text-center font-medium">
                                تاریخ ایجاد
                            </th>

                            <th className="px-4 py-4 text-center font-medium">
                                وضعیت
                            </th>

                            <th className="px-4 py-4 text-center font-medium">
                                عملیات
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">
                        {comments.map((item) => (
                            <tr
                                key={item._id}
                                className="hover:bg-gray-50 transition"
                            >
                                <td className="px-4 py-4 text-center">
                                    <p className="text-sm text-gray-700 max-w-xs mx-auto line-clamp-2">
                                        {shortenText(item.text, 15)}
                                    </p>
                                </td>

                                <td className="px-4 py-4 text-center">
                                    <p className="text-sm text-gray-700 max-w-xs mx-auto line-clamp-2">
                                        {item.user.firstName} {item.user.lastName}
                                    </p>
                                </td>

                                <td className="px-4 py-4 text-center">
                                    <p className="text-sm text-gray-700 max-w-xs mx-auto line-clamp-2">
                                        {new Date(item.createdAt).toLocaleString("fa-IR", {
                                            year: "numeric",
                                            month: "numeric",
                                            day: "numeric"
                                        })}
                                    </p>
                                </td>

                                <td className="px-4 py-4 text-center">
                                    <span
                                        className={`px-3 py-1.5 rounded-lg text-xs font-medium ${item.isActive
                                            ? "bg-green-50 text-green-600"
                                            : "bg-red-50 text-red-600"
                                            }`}
                                    >
                                        {item.isActive ? "فعال" : "غیرفعال"}
                                    </span>
                                </td>

                                <td className="px-4 py-4">
                                    <div className="flex justify-center gap-2">
                                        <button
                                            onClick={() => { setStatusComment(item) }}
                                            title="تغییر وضعیت"
                                            aria-label="تغییر وضعیت"
                                            className={`${actionButtonClass} text-blue-600 bg-blue-50 hover:bg-blue-100`}
                                        >
                                            <TfiExchangeVertical size={17} />
                                        </button>

                                        <button
                                            onClick={() => { setDeleteComment(item) }}
                                            title="حذف"
                                            aria-label="حذف"
                                            className={`${actionButtonClass} text-red-600 bg-red-50 hover:bg-red-100`}
                                        >
                                            <FiTrash2 size={17} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Empty State */}
            {comments.length === 0 && (
                <div className="py-12 sm:py-16 flex flex-col items-center text-center">
                    <FiMessageSquare
                        size={36}
                        className="text-gray-300 mb-3"
                    />

                    <p className="text-sm sm:text-base font-semibold text-gray-600">
                        دیدگاهی پیدا نشد!
                    </p>

                    <p className="text-xs sm:text-sm text-gray-400 mt-2">
                        هنوز دیدگاهی ثبت نشده است.
                    </p>
                </div>
            )}

            <CommentStatusModal
                comment={statusComment}
                onClose={() => { setStatusComment(null) }}
            />
            <CommentDeleteModal
                comment={deleteComment}
                onClose={() => { setDeleteComment(null) }}
            />
        </div>
    );
}

export default CommentList;