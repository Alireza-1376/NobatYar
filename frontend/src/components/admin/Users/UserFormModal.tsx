import { FiX, FiCheck } from "react-icons/fi";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import type { User } from "../../../types/auth";
import Input from "../../../ui/Input";
import Loading from "../../../ui/Loading";
import type { UpdateUserType } from "../../../types/admin";
import useUpdateUser from "./useUpdateUser";

interface Props {
    isOpen: boolean;
    editingUser: User | null;
    isLoading: boolean;
    onClose: () => void;
}


function UserFormModal({
    isOpen,
    editingUser,
    isLoading,
    onClose,
}: Props) {
    const { isPending, mutateAsync } = useUpdateUser()


    const initialValues = {
        firstName: editingUser?.firstName || "",
        lastName: editingUser?.lastName || "",
        phone: editingUser?.phone || "",
        email: editingUser?.email || "",
    };


    const validationSchema = Yup.object({
        firstName: Yup.string()
            .trim()
            .required("نام الزامی است")
            .min(2, "نام باید بین ۲ تا ۵۰ کاراکتر باشد")
            .max(50, "نام باید بین ۲ تا ۵۰ کاراکتر باشد"),

        lastName: Yup.string()
            .trim()
            .required("نام خانوادگی الزامی است")
            .min(2, "نام خانوادگی باید بین ۲ تا ۵۰ کاراکتر باشد")
            .max(50, "نام خانوادگی باید بین ۲ تا ۵۰ کاراکتر باشد"),

        phone: Yup.string()
            .trim()
            .required("شماره موبایل الزامی است")
            .matches(/^09\d{9}$/, "شماره موبایل باید ۱۱ رقم و با 09 شروع شود"),

        email: Yup.string()
            .trim()
            .email("ایمیل معتبر نیست")
    });

    const onSubmit = async (values: UpdateUserType) => {
        if (editingUser) {
            await mutateAsync({ data: values, id: editingUser?._id })
            onClose()
        }
    }


    if (!isOpen) return null;

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={onSubmit}
            enableReinitialize
        >
            {() => (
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
                            </div>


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
                                    {isPending ? (
                                        <Loading size="20" />
                                    ) : (
                                        <>
                                            <FiCheck size={17} />
                                            ذخیره تغییرات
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
