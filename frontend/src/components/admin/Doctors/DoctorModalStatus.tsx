
import { useEffect, useState } from "react";
import { FiCheck, FiX } from "react-icons/fi";
import type { User } from "../../../types/auth";
import Loading from "../../../ui/Loading";
import useChangeDoctorStatus from "./useChangeDoctorStatus";

interface Props {
    user: User | null;
    onClose: () => void;
}

function DoctorModalStatus({ user, onClose }: Props) {
    const [cooperationStatus, setCooperationStatus] = useState<User["cooperationStatus"]>("pending");
    const [rejectionReason, setRejectionReason] = useState("");
    const { isPending, mutateAsync } = useChangeDoctorStatus();

    useEffect(() => {
        if (user) {
            setCooperationStatus(user.cooperationStatus);
            setRejectionReason(user.rejectionReason ?? "");
        }
    }, [user]);

    if (!user) return null;

    const handleSubmit = async () => {
        if (
            cooperationStatus === "rejected" &&
            !rejectionReason.trim()
        ) {
            return;
        }

        await mutateAsync({
            id: user._id,
            cooperationStatus,
            rejectionReason:
                cooperationStatus === "rejected"
                    ? rejectionReason.trim()
                    : "",
        });

        onClose();
    };

    return (
        <div
            dir="rtl"
            className="fixed inset-0 z-70 flex items-center justify-center bg-black/50 p-3 sm:p-4"
            onClick={isPending ? undefined : onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="user-status-title"
                className="w-full max-w-md rounded-2xl bg-white shadow-xl"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="flex items-center justify-between border-b border-gray-100 px-4 py-4 sm:px-5">
                    <h2
                        id="user-status-title"
                        className="text-sm font-bold text-gray-800 sm:text-base"
                    >
                        تغییر وضعیت همکاری پزشک
                    </h2>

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
                    <div>
                        <label
                            htmlFor="cooperation-status"
                            className="mb-2 block text-xs font-medium text-gray-600 sm:text-sm"
                        >
                            وضعیت همکاری
                        </label>

                        <select
                            id="cooperation-status"
                            value={cooperationStatus}
                            disabled={isPending}
                            onChange={(event) => {
                                setCooperationStatus(
                                    event.target.value as User["cooperationStatus"]
                                );
                            }}
                            className="w-full cursor-pointer rounded-xl border border-gray-200 bg-gray-50 px-3 py-3 text-sm text-gray-700 outline-none transition focus:border-blue-500 disabled:opacity-60"
                        >
                            <option value="pending">در انتظار بررسی</option>
                            <option value="approved">تأیید شده</option>
                            <option value="rejected">رد شده</option>
                        </select>
                    </div>

                    {cooperationStatus === "rejected" && (
                        <div>
                            <label
                                htmlFor="rejection-reason"
                                className="mb-2 block text-xs font-medium text-gray-600 sm:text-sm"
                            >
                                دلیل رد درخواست
                                <span className="mr-1 text-red-500">*</span>
                            </label>

                            <textarea
                                id="rejection-reason"
                                value={rejectionReason}
                                onChange={(event) =>
                                    setRejectionReason(event.target.value)
                                }
                                disabled={isPending}
                                rows={4}
                                placeholder="لطفاً دلیل رد درخواست پزشک را بنویسید..."
                                className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-3 py-3 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-blue-500 disabled:opacity-60"
                            />

                            {!rejectionReason.trim() && (
                                <p className="mt-1 text-xs text-red-500">
                                    وارد کردن دلیل رد درخواست الزامی است.
                                </p>
                            )}
                        </div>
                    )}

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
                            onClick={handleSubmit}
                            disabled={
                                isPending ||
                                (cooperationStatus === "rejected" &&
                                    !rejectionReason.trim())
                            }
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

export default DoctorModalStatus;
