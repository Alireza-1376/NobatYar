
import { Form, Formik, type FormikHelpers } from "formik";
import Input from "../../ui/Input";
import * as Yup from 'yup';
import type { LoginType } from "../../types/auth";
import useLogin from "./useLogin";
import { Link, useNavigate } from "react-router-dom";
import Loading from "../../ui/Loading";
import { FaArrowRight } from "react-icons/fa6";


function Login() {
    const { isPending, mutateAsync } = useLogin();
    const navigate = useNavigate();

    const initialValues = {
        identifier: "",
        password: ""
    }

    const validationSchema = Yup.object({
        identifier: Yup.string()
            .trim()
            .required("شماره موبایل یا ایمیل الزامی است")
            .test(
                "valid-identifier",
                "شماره موبایل یا ایمیل معتبر نیست",
                (value) => {
                    if (!value) return true;

                    const isPhone = /^09\d{9}$/.test(value);
                    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

                    return isPhone || isEmail;
                }
            ),

        password: Yup.string()
            .required("رمز عبور الزامی است")
            .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد"),
    });

    const onSubmit = async (values: LoginType, { resetForm }: FormikHelpers<LoginType>) => {
        await mutateAsync(values)
        resetForm()
        navigate("/")
    }
    
    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={onSubmit}
        >
            <div dir="rtl" className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 via-slate-50 to-sky-100 px-4 py-10">
                <div className="w-full max-w-md rounded-3xl border border-white bg-white/90 p-7 shadow-2xl shadow-blue-900/10 backdrop-blur-sm sm:p-9">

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
                            ورود به حساب کاربری
                        </h1>
                        <p className="mt-2 text-sm text-slate-500">
                            برای دریافت نوبت پزشکی وارد حساب خود شوید
                        </p>
                        <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-blue-600" />
                    </div>

                    {/* Form */}
                    <Form className="space-y-5">
                        <div>
                            <Input
                                type="text"
                                label="شماره موبایل یا ایمیل"
                                name="identifier"
                                placeholder="شماره موبایل یا ایمیل خود را وارد کنید"
                            />
                        </div>
                        <div>
                            <Input
                                type="password"
                                label="رمز عبور"
                                name="password"
                                placeholder="رمز عبور خود را وارد کنید"
                            />
                        </div>
                        {/* Forgot Password */}
                        <div className="flex justify-start">
                            <Link to="/forget-password" className="text-sm font-medium text-blue-600 transition-colors hover:text-blue-800">
                                رمز عبور خود را فراموش کرده‌اید؟
                            </Link>
                        </div>
                        {/* Submit */}
                        <button type="submit" className="group cursor-pointer mt-3 w-full rounded-xl bg-linear-to-l from-blue-500 to-blue-400 py-3.5 font-bold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-800 hover:to-blue-600 hover:shadow-xl hover:shadow-blue-500/30 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60">
                            {isPending ? <div className="flex items-center justify-center"><Loading size="20" /></div> : " ورود به حساب"}
                        </button>
                    </Form>

                    {/* Register Link */}
                    <p className="mt-7 text-center text-sm text-slate-500">
                        هنوز ثبت نام نکرده‌اید؟
                        <Link to="/register" className="mr-1 font-bold text-blue-600 transition-colors hover:text-blue-800">
                            ایجاد حساب کاربری
                        </Link>
                    </p>

                </div>
            </div>
        </Formik>
    );
}

export default Login;
