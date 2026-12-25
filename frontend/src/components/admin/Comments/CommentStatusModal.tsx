import { useEffect, useState } from "react";
import { FiCheck, FiX } from "react-icons/fi";
import Loading from "../../../ui/Loading";
import useCommentStatus from "./useCommetStatus";
import type { Comment } from "../../../types/comments";

interface Props {
    comment: Comment | null;
    onClose: () => void;
}

function CommentStatusModal({ comment, onClose }: Props) {
    const [isActive, setIsActive] = useState(true);
    const { isPending, changeStatus } = useCommentStatus();


    useEffect(() => {
        if (comment) {
            setIsActive(comment.isActive);
        }
    }, [comment]);

    if (!comment) return null;

    const handleChangeStatus = async () => {
        await changeStatus({ id: comment._id })
        onClose()
    }

    return (
        <div
            dir="rtl"
            className="fixed inset-0 z-70 flex items-center justify-center bg-black/50 p-3 sm:p-4"
            onClick={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="user-status-title"
                className="w-full max-w-md rounded-2xl bg-white shadow-xl"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="flex items-center justify-between border-b border-gray-100 px-4 py-4 sm:px-5">
                    <div>
                        <h2
                            id="user-status-title"
                            className="text-sm font-bold text-gray-800 sm:text-base"
                        >
                            {comment.parent ? "تغییر وضعیت پاسخ" : "تغییر وضعیت نظر"}
                        </h2>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isPending}
                        aria-label="بستن"
                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-gray-100 text-gray-500 transition hover:bg-red-50 hover:text-red-500 disabled:opacity-60"
                    >
                        <FiX size={20} />
                    </button>
                </div>

                <div className="space-y-4 p-4 sm:p-5">

                    <div className="text-sm space-y-4 flex flex-col gap-2 text-gray-600 bg-blue-100 p-2 rounded-lg">
                        <p className="font-bold">متن دیدگاه :</p>
                        {comment.text}
                    </div>

                    <div>
                        <label
                            htmlFor="user-status"
                            className="mb-2 block text-xs font-medium text-gray-600 sm:text-sm"
                        >
                            {comment.parent ? "وضعیت پاسخ" : "وضعیت نظر"}
                        </label>
                        <select
                            id="user-status"
                            value={isActive ? "active" : "inactive"}
                            onChange={(event) => setIsActive(event.target.value === "active")}
                            disabled={isPending}
                            className="w-full cursor-pointer rounded-xl border border-gray-200 bg-gray-50 px-3 py-3 text-sm text-gray-700 outline-none transition focus:border-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <option value="active">فعال</option>
                            <option value="inactive">غیرفعال</option>
                        </select>
                    </div>

                    <div className="flex flex-col-reverse gap-2 border-t border-gray-100 pt-4 sm:flex-row sm:gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isPending}
                            className="flex-1 cursor-pointer rounded-xl border border-gray-200 py-2.5 text-xs text-gray-600 transition hover:bg-gray-50 disabled:opacity-60 sm:py-3 sm:text-sm"
                        >
                            انصراف
                        </button>
                        <button
                            type="button"
                            onClick={handleChangeStatus}
                            disabled={isPending}
                            className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 py-2.5 text-xs text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:py-3 sm:text-sm"
                        >
                            {isPending ? (
                                <Loading size="20" />
                            ) : (
                                <>
                                    <FiCheck size={17} />
                                    ذخیره وضعیت
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default CommentStatusModal;
