import { Form, Formik, type FormikHelpers } from "formik";
import Input from "../../ui/Input";
import useRegister from "./useRegister";
import * as Yup from 'yup';
import type { RegisterType } from "../../types/auth";
import Loading from "../../ui/Loading";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";

function Register() {
    const { isPending, mutateAsync } = useRegister();
    const navigate = useNavigate();
    const initialValues = {
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        password: "",
        confirmPassword: "",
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
            .email("ایمیل معتبر نیست"),

        password: Yup.string()
            .required("رمز عبور الزامی است")
            .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد"),

        confirmPassword: Yup.string()
            .required("تکرار رمز عبور الزامی است")
            .oneOf([Yup.ref("password")], "رمز عبور و تکرار آن یکسان نیستند"),
    });

    const onSubmit = async (values: RegisterType, { resetForm }: FormikHelpers<RegisterType>) => {
        try {
            await mutateAsync(values);
            navigate("/login")
            resetForm();
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={onSubmit}
        >
            <div
                dir="rtl"
                className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 via-slate-50 to-sky-100 px-4 py-10"
            >
                <div className="w-full max-w-md rounded-3xl border border-white bg-white/90 p-4 shadow-2xl shadow-blue-900/10 backdrop-blur-sm sm:p-9">
                    {/* Back Button */}
                    <button
                        type="button"
                        onClick={() => navigate("/")}
                        className="mb-6 flex items-center gap-2 rounded-xl text-sm font-semibold text-slate-600 transition-all cursor-pointer"
                    >
                        <FaArrowRight />
                        بازگشت
                    </button>

                    {/* Header */}
                    <div className="mb-8 text-center">

                        <h1 className="text-2xl font-extrabold text-slate-800">
                            ثبت نام
                        </h1>

                        <p className="mt-2 text-sm text-slate-500">
                            برای دریافت نوبت پزشکی ثبت نام کنید
                        </p>

                        <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-blue-600" />

                    </div>

                    {/* Form */}
                    <Form className="space-y-4">
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <Input
                                    name="firstName"
                                    label="نام"
                                    type="text"
                                    placeholder="نام"
                                />
                            </div>
                            <div>
                                <Input
                                    name="lastName"
                                    label="نام خانوادگی"
                                    type="text"
                                    placeholder="نام خانوادگی"
                                />
                            </div>
                        </div>

                        <div>
                            <Input
                                name="phone"
                                label="شماره موبایل"
                                type="tel"
                                placeholder="09123456789"
                            />
                        </div>

                        <div>
                            <Input
                                name="email"
                                label="ایمیل"
                                type="email"
                                placeholder="example@gmail.com"
                            />
                        </div>

                        <div>
                            <Input
                                name="password"
                                label="رمز عبور"
                                type="password"
                                placeholder="رمز عبور خود را وارد کنید"
                            />
                        </div>

                        <div>
                            <Input
                                name="confirmPassword"
                                label="تکرار رمز عبور"
                                type="password"
                                placeholder="رمز عبور را مجدداً وارد کنید"
                            />
                        </div>
                        <button type="submit" className="group mt-3 w-full rounded-xl bg-linear-to-l from-blue-500 cursor-pointer to-blue-400 py-3.5 font-bold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-800 hover:to-blue-600 hover:shadow-xl hover:shadow-blue-500/30 active:translate-y-0">
                            {isPending ? <div className="flex items-center justify-center"><Loading size="20" /></div> : " ثبت نام"}
                        </button>
                    </Form>

                    {/* Login Link */}
                    <p className="mt-7 text-center text-sm text-slate-500">
                        قبلاً ثبت نام کرده‌اید؟
                        <Link to="/login" className="mr-1 font-bold text-blue-600 transition-colors hover:text-blue-600">
                            ورود به حساب
                        </Link>
                    </p>

                    {/* Footer */}
                    <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400">
                        <span>🔒</span>
                        اطلاعات شما به صورت امن نگهداری می‌شود
                    </div>

                </div>
            </div>
        </Formik>
    );
}

export default Register;