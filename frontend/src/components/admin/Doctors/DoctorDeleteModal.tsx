import { FiTrash2 } from "react-icons/fi";
import Loading from "../../../ui/Loading";
import useDoctorDelete from "./useDoctorDelete";

interface Props {
    isOpen: boolean;
    onClose: () => void;
    userId: string | null;
}

function DoctorDeleteModal({
    isOpen,
    onClose,
    userId,
}: Props) {

    const { isPending, mutateAsync } = useDoctorDelete();

    if (!isOpen) return null;

    async function handleDelete() {
        if (userId) {
            await mutateAsync({ id: userId })
            onClose();
        }
    }

    return (
        <div
            className="fixed inset-0 z-70 bg-black/50 flex items-center justify-center p-3 sm:p-4"
            onClick={onClose}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="bg-white w-full max-w-sm rounded-2xl p-5 sm:p-6 shadow-xl"
            >
                <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto rounded-full bg-red-50 text-red-600 flex items-center justify-center mb-4">
                    <FiTrash2 size={23} />
                </div>

                <h3 className="text-base sm:text-lg font-bold text-gray-800 text-center">
                    حذف درخواست
                </h3>

                <p className="text-xs sm:text-sm text-gray-500 text-center mt-2 leading-7">
                    آیا مطمئن هستید که می‌خواهید این درخواست را حذف کنید؟
                    این عملیات قابل بازگشت نیست.
                </p>

                <div className="flex gap-2 sm:gap-3 mt-5 sm:mt-6">
                    <button
                        onClick={onClose}
                        disabled={isPending}
                        className="flex-1 cursor-pointer py-2.5 sm:py-3 text-xs sm:text-sm rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50"
                    >
                        انصراف
                    </button>

                    <button
                        onClick={handleDelete}
                        disabled={isPending}
                        className="flex-1 flex justify-center cursor-pointer py-2.5 sm:py-3 text-xs sm:text-sm rounded-xl bg-red-600 text-white hover:bg-red-700 transition disabled:opacity-60"
                    >
                        {isPending ? (
                            <Loading size="20" />
                        ) : (
                            "بله، حذف کن"
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default DoctorDeleteModal;
