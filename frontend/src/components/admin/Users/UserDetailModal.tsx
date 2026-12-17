import {
    FiUser,
    FiPhone,
    FiMail,
    FiShield,
    FiBriefcase,
    FiCheckCircle,
    FiCalendar,
    FiX,
} from "react-icons/fi";

import type { User } from "../../../types/auth";

interface Props {
    user: User | null;
    onClose: () => void;
    onEdit: (user: User) => void;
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

function UserDetailsModal({ user, onClose }: Props) {
    if (!user) return null;

    const DetailItem = ({
        icon: Icon,
        label,
        value,
    }: {
        icon: React.ElementType;
        label: string;
        value: React.ReactNode;
    }) => (
        <div className="flex items-start gap-3 p-3 sm:p-4 rounded-xl bg-gray-50">
            <div className="w-9 h-9 rounded-lg bg-white text-blue-600 flex items-center justify-center shrink-0">
                <Icon size={18} />
            </div>

            <div className="min-w-0">
                <p className="text-xs text-gray-400 mb-1">{label}</p>
                <div className="text-sm font-medium text-gray-700 wrap-break-word">
                    {value || "ثبت نشده"}
                </div>
            </div>
        </div>
    );


    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-5"
            onClick={onClose}
        >
            <div
                dir="rtl"
                role="dialog"
                aria-modal="true"
                aria-labelledby="user-details-title"
                className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="sticky top-0 z-10 bg-white border-b border-gray-100 px-4 sm:px-6 py-4 flex items-center justify-between">
                    <div>
                        <h2
                            id="user-details-title"
                            className="text-base sm:text-lg font-bold text-gray-800"
                        >
                            جزئیات اطلاعات کاربر
                        </h2>

                        <p className="text-xs text-gray-400 mt-1">
                            مشاهده اطلاعات کامل حساب کاربری
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        aria-label="بستن"
                        className="w-9 h-9 cursor-pointer flex items-center justify-center rounded-xl bg-gray-100 text-gray-500 hover:bg-red-50 hover:text-red-500 transition"
                    >
                        <FiX size={20} />
                    </button>
                </div>

                <div className="p-4 sm:p-6">

                    {/* Profile */}
                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-6">
                        <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                            <FiUser size={32} />
                        </div>

                        <div className="text-center sm:text-right flex-1">
                            <h3 className="text-lg font-bold text-gray-800">
                                {user.firstName} {user.lastName}
                            </h3>

                            <p className="text-sm text-gray-400 mt-1">
                                {user.email || "بدون ایمیل"}
                            </p>

                            <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-3">
                                <span className="px-3 py-1 rounded-lg text-xs font-medium bg-blue-50 text-blue-600">
                                    {roleLabels[user.role]}
                                </span>

                                <span
                                    className={`px-3 py-1 rounded-lg text-xs font-medium ${user.isActive
                                        ? "bg-green-50 text-green-600"
                                        : "bg-red-50 text-red-600"
                                        }`}
                                >
                                    {user.isActive ? "حساب فعال" : "حساب غیرفعال"}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Personal Information */}
                    <div className="mb-6">
                        <h4 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                            <FiUser className="text-blue-500" />
                            اطلاعات شخصی
                        </h4>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <DetailItem
                                icon={FiUser}
                                label="نام و نام خانوادگی"
                                value={`${user.firstName} ${user.lastName}`}
                            />

                            <DetailItem
                                icon={FiPhone}
                                label="شماره تماس"
                                value={user.phone}
                            />

                            <DetailItem
                                icon={FiMail}
                                label="آدرس ایمیل"
                                value={user.email || "ثبت نشده"}
                            />

                            <DetailItem
                                icon={FiShield}
                                label="نقش کاربر"
                                value={roleLabels[user.role]}
                            />
                        </div>
                    </div>

                    {/* Doctor Information */}
                    {user.role === "doctor" && (
                        <div className="mb-6">
                            <h4 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                                <FiBriefcase className="text-blue-500" />
                                اطلاعات تخصصی
                            </h4>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <DetailItem
                                    icon={FiBriefcase}
                                    label="تخصص پزشکی"
                                    value={user.specialty || "ثبت نشده"}
                                />

                                <DetailItem
                                    icon={FiCheckCircle}
                                    label="وضعیت همکاری"
                                    value={cooperationLabels[user.cooperationStatus]}
                                />
                            </div>
                        </div>
                    )}

                    {/* Account Information */}
                    <div>
                        <h4 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                            <FiShield className="text-blue-500" />
                            اطلاعات حساب کاربری
                        </h4>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <DetailItem
                                icon={FiCheckCircle}
                                label="وضعیت حساب"
                                value={user.isActive ? "فعال" : "غیرفعال"}
                            />

                            <DetailItem
                                icon={FiCalendar}
                                label="شناسه کاربر"
                                value={user._id}
                            />

                            {user.role !== "doctor" && (
                                <DetailItem
                                    icon={FiBriefcase}
                                    label="وضعیت همکاری"
                                    value={cooperationLabels[user.cooperationStatus]}
                                />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default UserDetailsModal;
