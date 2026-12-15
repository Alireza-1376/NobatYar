import { FiX, FiCheck } from "react-icons/fi";
import { Form, Formik } from "formik";
import * as Yup from "yup";

import type { User } from "../../../types/auth";
import Input from "../../../ui/Input";
import Loading from "../../../ui/Loading";

interface Props {
    isOpen: boolean;
    editingUser: User | null;
    isLoading: boolean;
    onClose: () => void;
}

export interface UserFormValues {
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
    password: string;
    role: User["role"];
    specialty: string;
    medicalSystemCode: string;
    clinicName: string;
    clinicAddress: string;
    city: string;
    biography: string;
    cooperationStatus: User["cooperationStatus"];
    isActive: boolean;
}

function UserFormModal({
    isOpen,
    editingUser,
    isLoading,
    onClose,
}: Props) {

    const initialValues: UserFormValues = {
        firstName: editingUser?.firstName || "",
        lastName: editingUser?.lastName || "",
        phone: editingUser?.phone || "",
        email: editingUser?.email || "",
        password: "",
        role: editingUser?.role || "patient",
        specialty: editingUser?.specialty || "",
        medicalSystemCode: editingUser?.medicalSystemCode || "",
        clinicName: editingUser?.clinicName || "",
        clinicAddress: editingUser?.clinicAddress || "",
        city: editingUser?.city || "",
        biography: editingUser?.biography || "",
        cooperationStatus: editingUser?.cooperationStatus || "not_requested",
        isActive: editingUser?.isActive ?? true,
    };

    const validationSchema = Yup.object({
        firstName: Yup.string()
            .trim()
            .required("نام الزامی است")
            .min(2, "نام حداقل ۲ کاراکتر باشد")
            .max(50, "نام حداکثر ۵۰ کاراکتر باشد"),

        lastName: Yup.string()
            .trim()
            .required("نام خانوادگی الزامی است")
            .min(2, "نام خانوادگی حداقل ۲ کاراکتر باشد")
            .max(50, "نام خانوادگی حداکثر ۵۰ کاراکتر باشد"),

        phone: Yup.string()
            .required("شماره موبایل الزامی است"),

        email: Yup.string()
            .email("ایمیل معتبر نیست")
            .nullable(),

        password: editingUser
            ? Yup.string().notRequired()
            : Yup.string()
                .required("رمز عبور الزامی است")
                .min(8, "رمز عبور حداقل ۸ کاراکتر باشد"),

        role: Yup.string()
            .oneOf(["patient", "doctor", "admin"])
            .required(),

        specialty: Yup.string().when("role", {
            is: "doctor",
            then: schema => schema.trim().required("تخصص الزامی است"),
            otherwise: schema => schema.notRequired(),
        }),
    });

    if (!isOpen) return null;

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={async (values) => {
                console.log(values)
            }}
            enableReinitialize
        >
            {({ values, setFieldValue }) => (
                <div
                    className="fixed inset-0 z-60 bg-black/50 flex items-center justify-center p-3 sm:p-4"
                    onClick={onClose}
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white w-full max-w-2xl rounded-2xl shadow-xl overflow-hidden max-h-[90vh] flex flex-col"
                    >
                        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-gray-100">
                            <h2 className="text-sm sm:text-base font-bold text-gray-800">
                                {editingUser ? "ویرایش کاربر" : "افزودن کاربر جدید"}
                            </h2>

                            <button
                                type="button"
                                onClick={onClose}
                                className="p-2 cursor-pointer rounded-lg hover:bg-gray-100 text-gray-500"
                                aria-label="بستن"
                            >
                                <FiX size={20} />
                            </button>
                        </div>

                        <Form className="p-4 sm:p-5 space-y-4 overflow-y-auto">

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Input label="نام" name="firstName" type="text" placeholder="نام کاربر" />

                                <Input label="نام خانوادگی" name="lastName" type="text" placeholder="نام خانوادگی" />

                                <Input label="شماره موبایل" name="phone" type="text" placeholder="09123456789" />

                                <Input label="ایمیل" name="email" type="email" placeholder="example@gmail.com" />

                                {!editingUser && (
                                    <Input label="رمز عبور" name="password" type="password" placeholder="حداقل ۸ کاراکتر" />
                                )}
                            </div>

                            <div className="border-t border-gray-100 pt-4">
                                <h3 className="text-sm font-bold text-gray-700 mb-3">
                                    اطلاعات حساب کاربری
                                </h3>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs text-gray-600 mb-2">
                                            نقش کاربر
                                        </label>

                                        <select
                                            name="role"
                                            value={values.role}
                                            onChange={(e) => {
                                                setFieldValue("role", e.target.value);
                                                if (e.target.value !== "doctor") {
                                                    setFieldValue("cooperationStatus", "not_requested");
                                                }
                                            }}
                                            className="w-full border border-gray-200 rounded-xl px-3 py-3 text-sm outline-none focus:border-blue-500"
                                        >
                                            <option value="patient">بیمار</option>
                                            <option value="doctor">پزشک</option>
                                            <option value="admin">مدیر</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-xs text-gray-600 mb-2">
                                            وضعیت حساب
                                        </label>

                                        <select
                                            value={values.isActive ? "true" : "false"}
                                            onChange={(e) => setFieldValue("isActive", e.target.value === "true")}
                                            className="w-full border border-gray-200 rounded-xl px-3 py-3 text-sm outline-none focus:border-blue-500"
                                        >
                                            <option value="true">فعال</option>
                                            <option value="false">غیرفعال</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {values.role === "doctor" && (
                                <div className="border-t border-gray-100 pt-4 space-y-4">
                                    <h3 className="text-sm font-bold text-gray-700">
                                        اطلاعات تخصصی پزشک
                                    </h3>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <Input label="تخصص" name="specialty" type="text" placeholder="قلب و عروق" />

                                        <Input label="کد نظام پزشکی" name="medicalSystemCode" type="text" placeholder="کد نظام پزشکی" />

                                        <Input label="نام کلینیک" name="clinicName" type="text" placeholder="نام کلینیک" />

                                        <Input label="شهر" name="city" type="text" placeholder="تهران" />
                                    </div>

                                    <Input label="آدرس کلینیک" name="clinicAddress" type="text" placeholder="آدرس کلینیک" />

                                    <Input label="بیوگرافی" name="biography" type="text" as="textarea" placeholder="درباره پزشک..." />

                                    <div>
                                        <label className="block text-xs text-gray-600 mb-2">
                                            وضعیت همکاری
                                        </label>

                                        <select
                                            value={values.cooperationStatus}
                                            onChange={(e) => setFieldValue("cooperationStatus", e.target.value)}
                                            className="w-full border border-gray-200 rounded-xl px-3 py-3 text-sm outline-none focus:border-blue-500"
                                        >
                                            <option value="not_requested">درخواستی ندارد</option>
                                            <option value="pending">در انتظار بررسی</option>
                                            <option value="approved">تأیید شده</option>
                                            <option value="rejected">رد شده</option>
                                            <option value="revoked">لغو شده</option>
                                        </select>
                                    </div>
                                </div>
                            )}

                            <div className="flex flex-col-reverse sm:flex-row gap-2 sm:gap-3 pt-3 border-t border-gray-100">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="flex-1 cursor-pointer py-3 text-xs sm:text-sm rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50"
                                >
                                    انصراف
                                </button>

                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="flex-1 cursor-pointer flex items-center justify-center gap-2 py-3 text-xs sm:text-sm rounded-xl bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60"
                                >
                                    {isLoading ? (
                                        <Loading size="20" />
                                    ) : (
                                        <>
                                            <FiCheck size={17} />
                                            {editingUser ? "ذخیره تغییرات" : "ثبت کاربر"}
                                        </>
                                    )}
                                </button>
                            </div>
                        </Form>
                    </div>
                </div>
            )}
        </Formik>
    );
}

export default UserFormModal;
