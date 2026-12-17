import { FiFilter, FiPhone, FiSearch, FiUser } from "react-icons/fi";
import { useSearchParams } from "react-router-dom";
import type { User } from "../../../types/auth";
import useGetDoctors from "./useGetDoctors";

const cooperationLabels: Record<User["cooperationStatus"], string> = {
    not_requested: "درخواستی ندارد",
    pending: "در انتظار بررسی",
    approved: "تأیید شده",
    rejected: "رد شده",
    revoked: "لغو شده",
};

function Doctors() {
    const [searchParams, setSearchParams] = useSearchParams();
    const { doctors, pagination } = useGetDoctors();

    const updateFilter = (key: string, value: string) => {
        const nextParams = new URLSearchParams(searchParams);

        if (value) {
            nextParams.set(key, value);
        } else {
            nextParams.delete(key);
        }

        if (key !== "page") {
            nextParams.set("page", "1");
        }

        setSearchParams(nextParams);
    };

    const getStatusClass = (status: User["cooperationStatus"]) => {
        switch (status) {
            case "approved":
                return "bg-green-50 text-green-600";
            case "pending":
                return "bg-yellow-50 text-yellow-600";
            case "rejected":
                return "bg-red-50 text-red-600";
            default:
                return "bg-gray-100 text-gray-600";
        }
    };

    const filterClass = "w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-3 text-sm text-gray-700 outline-none transition focus:border-blue-500";

    return (
        <div dir="rtl" className="space-y-4 sm:space-y-6">
            <div>
                <h1 className="text-lg font-bold text-gray-800 sm:text-2xl">
                    مدیریت پزشکان
                </h1>
            </div>

            <section className="rounded-2xl border border-gray-200 bg-white p-3 sm:p-4">
                <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-700">
                    <FiFilter className="text-blue-600" />
                    فیلتر پزشکان
                </h2>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    <div className="relative">
                        <FiSearch className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            value={searchParams.get("search") || ""}
                            onChange={(event) => updateFilter("search", event.target.value)}
                            placeholder="نام، شماره تماس یا کد نظام پزشکی"
                            className={`${filterClass} pr-10`}
                        />
                    </div>

                    <input
                        value={searchParams.get("specialty") || ""}
                        onChange={(event) => updateFilter("specialty", event.target.value)}
                        placeholder="تخصص"
                        aria-label="فیلتر بر اساس تخصص"
                        className={filterClass}
                    />

                    <input
                        value={searchParams.get("city") || ""}
                        onChange={(event) => updateFilter("city", event.target.value)}
                        placeholder="شهر"
                        aria-label="فیلتر بر اساس شهر"
                        className={filterClass}
                    />

                    <select
                        value={searchParams.get("cooperationStatus") || ""}
                        onChange={(event) =>
                            updateFilter("cooperationStatus", event.target.value)
                        }
                        aria-label="فیلتر وضعیت همکاری"
                        className={filterClass}
                    >
                        <option value="">همه وضعیت‌های همکاری</option>
                        <option value="pending">در انتظار بررسی</option>
                        <option value="approved">تأیید شده</option>
                        <option value="rejected">رد شده</option>
                        <option value="revoked">لغو شده</option>
                    </select>

                    <select
                        value={searchParams.get("isActive") || ""}
                        onChange={(event) => updateFilter("isActive", event.target.value)}
                        aria-label="فیلتر وضعیت حساب"
                        className={filterClass}
                    >
                        <option value="">همه وضعیت‌های حساب</option>
                        <option value="true">حساب فعال</option>
                        <option value="false">حساب غیرفعال</option>
                    </select>

                    <select
                        value={searchParams.get("sort") || "newest"}
                        onChange={(event) => updateFilter("sort", event.target.value)}
                        aria-label="مرتب‌سازی پزشکان"
                        className={filterClass}
                    >
                        <option value="newest">جدیدترین</option>
                        <option value="oldest">قدیمی‌ترین</option>
                    </select>

                    <select
                        value={searchParams.get("limit") || "10"}
                        onChange={(event) => updateFilter("limit", event.target.value)}
                        aria-label="تعداد پزشک در هر صفحه"
                        className={filterClass}
                    >
                        <option value={10}>۱۰ پزشک در هر صفحه</option>
                        <option value={20}>۲۰ پزشک در هر صفحه</option>
                        <option value={50}>۵۰ پزشک در هر صفحه</option>
                    </select>
                </div>
            </section>

            {doctors.length > 0 ? (
            <>
                <div className="hidden overflow-x-auto md:block">
                    <table className="w-full text-right">
                        <thead className="bg-gray-50 text-xs text-gray-500 sm:text-sm">
                            <tr>
                                <th className="px-4 py-4 text-center font-medium">پزشک</th>
                                <th className="px-4 py-4 text-center font-medium">شماره تماس</th>
                                <th className="px-4 py-4 text-center font-medium">تخصص</th>
                                <th className="px-4 py-4 text-center font-medium">شهر</th>
                                <th className="px-4 py-4 text-center font-medium">کد نظام پزشکی</th>
                                <th className="px-4 py-4 text-center font-medium">وضعیت همکاری</th>
                                <th className="px-4 py-4 text-center font-medium">وضعیت حساب</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {doctors.map((doctor) => (
                                <tr key={doctor._id} className="hover:bg-gray-50">
                                    <td className="px-4 py-4 text-center text-sm font-medium text-gray-700">
                                        {doctor.firstName} {doctor.lastName}
                                    </td>
                                    <td className="px-4 py-4 text-center text-sm text-gray-600">
                                        {doctor.phone}
                                    </td>
                                    <td className="px-4 py-4 text-center text-sm text-gray-600">
                                        {doctor.specialty || "ثبت نشده"}
                                    </td>
                                    <td className="px-4 py-4 text-center text-sm text-gray-600">
                                        {doctor.city || "ثبت نشده"}
                                    </td>
                                    <td className="px-4 py-4 text-center text-sm text-gray-600">
                                        {doctor.medicalSystemCode || "ثبت نشده"}
                                    </td>
                                    <td className="px-4 py-4 text-center">
                                        <span className={`rounded-lg px-3 py-1.5 text-xs font-medium ${getStatusClass(doctor.cooperationStatus)}`}>
                                            {cooperationLabels[doctor.cooperationStatus]}
                                        </span>
                                    </td>
                                    <td className="px-4 py-4 text-center">
                                        <span className={`rounded-lg px-3 py-1.5 text-xs font-medium ${doctor.isActive ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"}`}>
                                            {doctor.isActive ? "فعال" : "غیرفعال"}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="divide-y divide-gray-100 md:hidden">
                    {doctors.map((doctor) => (
                        <article key={doctor._id} className="space-y-3 p-4">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                                    <FiUser size={19} />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <h3 className="text-sm font-semibold text-gray-800">
                                        {doctor.firstName} {doctor.lastName}
                                    </h3>
                                    <p className="mt-1 text-xs text-gray-400">
                                        {doctor.specialty || "تخصص ثبت نشده"}
                                    </p>
                                </div>
                                <span className={`rounded-lg px-2.5 py-1 text-[10px] ${doctor.isActive ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"}`}>
                                    {doctor.isActive ? "فعال" : "غیرفعال"}
                                </span>
                            </div>

                            <div className="space-y-2 text-xs text-gray-500">
                                <p className="flex items-center gap-2">
                                    <FiPhone size={14} />
                                    <span dir="ltr">{doctor.phone}</span>
                                </p>
                                <p>شهر: {doctor.city || "ثبت نشده"}</p>
                                <p>کد نظام پزشکی: {doctor.medicalSystemCode || "ثبت نشده"}</p>
                                <p>
                                    وضعیت همکاری:{" "}
                                    <span className={`rounded-lg px-2 py-1 ${getStatusClass(doctor.cooperationStatus)}`}>
                                        {cooperationLabels[doctor.cooperationStatus]}
                                    </span>
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </>
            ) : (
                <div className="flex flex-col items-center rounded-2xl border border-gray-200 bg-white py-12 text-center">
                    <p className="text-sm font-semibold text-gray-600">پزشکی پیدا نشد.</p>
                    <p className="mt-2 text-xs text-gray-400">
                        فیلترها را تغییر دهید و دوباره تلاش کنید.
                    </p>
                </div>
            )}

            {pagination && doctors.length > 0 && pagination.totalPages > 1 && (
                <nav className="mt-6 flex items-center justify-center gap-3" aria-label="صفحه‌بندی پزشکان">
                    <button
                        type="button"
                        onClick={() => updateFilter("page", String(pagination.currentPage - 1))}
                        disabled={pagination.currentPage <= 1}
                        className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        قبلی
                    </button>
                    <span className="text-sm text-gray-600">
                        صفحه {pagination.currentPage} از {pagination.totalPages}
                    </span>
                    <button
                        type="button"
                        onClick={() => updateFilter("page", String(pagination.currentPage + 1))}
                        disabled={pagination.currentPage >= pagination.totalPages}
                        className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        بعدی
                    </button>
                </nav>
            )}
        </div>
    );
}

export default Doctors;
