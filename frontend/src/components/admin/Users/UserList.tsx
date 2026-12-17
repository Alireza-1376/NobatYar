import {
    FiUser,
    FiEdit2,
    FiTrash2,
    FiAlertCircle,
    FiPhone,
    FiMail,
} from "react-icons/fi";
import type { User } from "../../../types/auth";
import { GrView } from "react-icons/gr";
import { TfiExchangeVertical } from "react-icons/tfi";
import { useState } from "react";
import UserDetailsModal from "./UserDetailModal";
import UserStatusModal from "./UserStatusModal";

interface Props {
    users: User[];
    search: string;
    onSearch: (value: string) => void;
    onEdit: (user: User) => void;
    onDelete: (id: string) => void;
}

const roleLabels: Record<User["role"], string> = {
    patient: "بیمار",
    doctor: "پزشک",
    admin: "مدیر",
};

const cooperationLabels: Record<User["cooperationStatus"], string> = {
    not_requested: "درخواستی ندارد",
    pending: "در انتظار بررسی",
    approved: "تأیید شده",
    rejected: "رد شده",
    revoked: "لغو شده",
};

function UserList({ users, search, onEdit, onDelete }: Props) {
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [statusUser, setStatusUser] = useState<User | null>(null);

    const getRoleStyle = (role: User["role"]) => {
        switch (role) {
            case "admin":
                return "bg-purple-50 text-purple-600";
            case "doctor":
                return "bg-blue-50 text-blue-600";
            default:
                return "bg-gray-100 text-gray-600";
        }
    };

    const getCooperationStyle = (
        status: User["cooperationStatus"]
    ) => {
        switch (status) {
            case "approved":
                return "bg-green-50 text-green-600";
            case "pending":
                return "bg-yellow-50 text-yellow-600";
            case "rejected":
                return "bg-red-50 text-red-600";
            case "revoked":
                return "bg-gray-100 text-gray-600";
            default:
                return "bg-gray-50 text-gray-500";
        }
    };

    const actionButtonClass =
        "w-9 h-9 flex items-center justify-center cursor-pointer rounded-lg transition";

    return (
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-right">
                    <thead className="bg-gray-50 text-gray-500 text-xs sm:text-sm">
                        <tr>
                            <th className="px-4 py-4 text-center font-medium">
                                کاربر
                            </th>
                            <th className="px-4 py-4 text-center font-medium">
                                شماره تماس
                            </th>
                            <th className="px-4 py-4 text-center font-medium">
                                نقش
                            </th>
                            <th className="px-4 py-4 text-center font-medium">
                                وضعیت همکاری
                            </th>
                            <th className="px-4 py-4 text-center font-medium">
                                وضعیت حساب
                            </th>
                            <th className="px-4 py-4 text-center font-medium">
                                عملیات
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">
                        {users.map((item) => (
                            <tr
                                key={item._id}
                                className="hover:bg-gray-50 transition"
                            >
                                <td className="px-4 py-4">
                                    <div className="flex items-center justify-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                                            <FiUser size={20} />
                                        </div>

                                        <div className="min-w-0">
                                            <p className="text-sm font-semibold text-gray-700">
                                                {item.firstName} {item.lastName}
                                            </p>
                                            <p className="text-xs text-gray-400 mt-1">
                                                {item.email || "بدون ایمیل"}
                                            </p>
                                        </div>
                                    </div>
                                </td>

                                <td className="px-4 py-4 text-center text-sm text-gray-600">
                                    {item.phone}
                                </td>

                                <td className="px-4 py-4 text-center">
                                    <span
                                        className={`px-3 py-1.5 rounded-lg text-xs font-medium ${getRoleStyle(item.role)}`}
                                    >
                                        {roleLabels[item.role]}
                                    </span>
                                </td>

                                <td className="px-4 py-4 text-center">
                                    <span
                                        className={`px-3 py-1.5 rounded-lg text-xs font-medium ${getCooperationStyle(item.cooperationStatus)}`}
                                    >
                                        {cooperationLabels[item.cooperationStatus]}
                                    </span>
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
                                            onClick={() => setSelectedUser(item)}
                                            title="مشاهده جزئیات"
                                            aria-label="مشاهده جزئیات"
                                            className={`${actionButtonClass} text-blue-600 bg-blue-50 hover:bg-blue-100`}
                                        >
                                            <GrView size={17} />
                                        </button>

                                        <button
                                            onClick={() => onEdit(item)}
                                            title="ویرایش"
                                            aria-label="ویرایش"
                                            className={`${actionButtonClass} text-blue-600 bg-blue-50 hover:bg-blue-100`}
                                        >
                                            <FiEdit2 size={17} />
                                        </button>

                                        <button
                                            onClick={() => setStatusUser(item)}
                                            title="تغییر وضعیت کاربر"
                                            aria-label="تغییر وضعیت کاربر"
                                            className={`${actionButtonClass} text-blue-600 bg-blue-50 hover:bg-blue-100`}
                                        >
                                            <TfiExchangeVertical size={17} />
                                        </button>

                                        <button
                                            onClick={() => onDelete(item._id)}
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

            {/* Mobile Cards */}
            <div className="md:hidden divide-y divide-gray-100">
                {users.map((item) => (
                    <div
                        key={item._id}
                        className="p-3 sm:p-4 space-y-3"
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                                <FiUser size={19} />
                            </div>

                            <div className="flex-1 min-w-0">
                                <h3 className="text-sm font-semibold text-gray-800">
                                    {item.firstName} {item.lastName}
                                </h3>

                                <p className="text-xs text-gray-400 mt-1">
                                    {roleLabels[item.role]}
                                </p>
                            </div>

                            <span
                                className={`px-2.5 py-1 rounded-lg text-[10px] ${item.isActive
                                    ? "bg-green-50 text-green-600"
                                    : "bg-red-50 text-red-600"
                                    }`}
                            >
                                {item.isActive ? "فعال" : "غیرفعال"}
                            </span>
                        </div>

                        <div className="space-y-2 text-xs text-gray-500">
                            <div className="flex items-center gap-2">
                                <FiPhone size={14} />
                                <span dir="ltr">{item.phone}</span>
                            </div>

                            <div className="flex items-center gap-2">
                                <FiMail size={14} />
                                <span>{item.email || "بدون ایمیل"}</span>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            <span
                                className={`px-2.5 py-1 rounded-lg text-[10px] ${getCooperationStyle(item.cooperationStatus)}`}
                            >
                                {cooperationLabels[item.cooperationStatus]}
                            </span>

                            {item.specialty && (
                                <span className="px-2.5 py-1 rounded-lg text-[10px] bg-blue-50 text-blue-600">
                                    {item.specialty}
                                </span>
                            )}
                        </div>

                        {/* Mobile Actions - Icon Only */}
                        <div className="flex justify-end gap-2 pt-3 border-t border-gray-100">
                            <button
                                onClick={() => setSelectedUser(item)}
                                title="مشاهده جزئیات"
                                aria-label="مشاهده جزئیات"
                                className={`${actionButtonClass} text-blue-600 bg-blue-50 hover:bg-blue-100`}
                            >
                                <GrView size={17} />
                            </button>

                            <button
                                onClick={() => onEdit(item)}
                                title="ویرایش"
                                aria-label="ویرایش"
                                className={`${actionButtonClass} text-blue-600 bg-blue-50 hover:bg-blue-100`}
                            >
                                <FiEdit2 size={17} />
                            </button>

                            <button
                                onClick={() => setStatusUser(item)}
                                title="تغییر وضعیت کاربر"
                                aria-label="تغییر وضعیت کاربر"
                                className={`${actionButtonClass} text-blue-600 bg-blue-50 hover:bg-blue-100`}
                            >
                                <TfiExchangeVertical size={17} />
                            </button>

                            <button
                                onClick={() => onDelete(item._id)}
                                title="حذف"
                                aria-label="حذف"
                                className={`${actionButtonClass} text-red-600 bg-red-50 hover:bg-red-100`}
                            >
                                <FiTrash2 size={17} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Empty State */}
            {users.length === 0 && (
                <div className="py-12 sm:py-16 flex flex-col items-center text-center">
                    <FiAlertCircle
                        size={36}
                        className="text-gray-300 mb-3"
                    />

                    <p className="text-sm sm:text-base font-semibold text-gray-600">
                        کاربری پیدا نشد!
                    </p>

                    <p className="text-xs sm:text-sm text-gray-400 mt-2">
                        {search
                            ? "عبارت جستجو را تغییر دهید."
                            : "هنوز کاربری ثبت نشده است."}
                    </p>
                </div>
            )}


            <UserDetailsModal
                user={selectedUser}
                onClose={() => setSelectedUser(null)}
                onEdit={onEdit}
            />
            <UserStatusModal
                user={statusUser}
                onClose={() => setStatusUser(null)}
            />
        </div>
    );
}

export default UserList;
