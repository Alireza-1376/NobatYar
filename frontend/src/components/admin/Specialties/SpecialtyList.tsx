import {
    FiAward,
    FiEdit2,
    FiTrash2,
    FiAlertCircle,
} from "react-icons/fi";
import type { Specialty } from "../../../types/specialty";
import shortenText from "../../../utils/shortText";

interface Props {
    specialties: Specialty[];
    search: string;
    onSearch: (value: string) => void;
    onEdit: (item: Specialty) => void;
    onDelete: (id: string) => void;
}

function SpecialtyList({
    specialties,
    search,
    onEdit,
    onDelete,
}: Props) {
    return (
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-right">
                    <thead className="bg-gray-50 text-gray-500 text-xs sm:text-sm">
                        <tr>
                            <th className="px-6 text-center py-4 font-medium">نام تخصص</th>
                            <th className="px-6 text-center py-4 font-medium">توضیحات</th>
                            <th className="px-6 text-center py-4 font-medium text-center">عملیات</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">
                        {specialties.map((item) => (
                            <tr key={item._id} className="hover:bg-gray-50 transition">
                                <td className="px-6 py-4 text-center">
                                    <div className="flex justify-center items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                                            <FiAward size={20} />
                                        </div>

                                        <span className="text-sm font-semibold text-gray-700">
                                            {item.name}
                                        </span>
                                    </div>
                                </td>

                                <td className="px-6 py-4 text-center text-sm text-gray-500 max-w-md">
                                    {shortenText(item.description, 15) || "بدون توضیحات"}
                                </td>

                                <td className="px-6 py-4 text-center">
                                    <div className="flex justify-center gap-2">
                                        <button
                                            onClick={() => onEdit(item)}
                                            title="ویرایش"
                                            className="p-2.5 cursor-pointer text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition"
                                        >
                                            <FiEdit2 size={17} />
                                        </button>

                                        <button
                                            onClick={() => onDelete(item._id)}
                                            title="حذف"
                                            className="p-2.5 cursor-pointer text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition"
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

            {/* Mobile Cards */}
            <div className="md:hidden divide-y divide-gray-100">
                {specialties.map((item) => (
                    <div key={item._id} className="p-3 sm:p-4 space-y-3">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                                <FiAward size={18} />
                            </div>

                            <div className="flex-1 min-w-0">
                                <h3 className="text-xs sm:text-sm font-semibold text-gray-800">
                                    {item.name}
                                </h3>

                                <p className="text-[10px] sm:text-xs text-gray-400 mt-1">
                                    تخصص ثبت شده
                                </p>
                            </div>
                        </div>

                        <p className="text-[11px] sm:text-xs text-gray-500 leading-6">
                            {item.description || "بدون توضیحات"}
                        </p>

                        <div className="flex justify-end gap-2">
                            <button
                                onClick={() => onEdit(item)}
                                className="flex items-center gap-1.5 px-3 py-2 text-[11px] sm:text-xs text-blue-600 bg-blue-50 rounded-lg"
                            >
                                <FiEdit2 size={14} />
                                ویرایش
                            </button>

                            <button
                                onClick={() => onDelete(item._id)}
                                className="flex items-center gap-1.5 px-3 py-2 text-[11px] sm:text-xs text-red-600 bg-red-50 rounded-lg"
                            >
                                <FiTrash2 size={14} />
                                حذف
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Empty State */}
            {specialties.length === 0 && (
                <div className="py-12 sm:py-16 flex flex-col items-center text-center">
                    <FiAlertCircle size={36} className="text-gray-300 mb-3" />

                    <p className="text-sm sm:text-base font-semibold text-gray-600">
                        تخصصی پیدا نشد!
                    </p>

                    <p className="text-[11px] sm:text-sm text-gray-400 mt-2">
                        {search
                            ? "عبارت جستجو را تغییر دهید."
                            : "هنوز تخصصی ثبت نشده است."}
                    </p>
                </div>
            )}
        </div>
    );
}

export default SpecialtyList;
