import { Link, useNavigate } from "react-router-dom";
import Input from "../../ui/Input";
import { Form, Formik } from "formik";
import * as Yup from 'yup';
import type { ForgotPasswordType } from "../../types/auth";
import useForgetPassword from "./useForgetPassword";
import Loading from "../../ui/Loading";

function ForgotPassword() {
    const navigate = useNavigate();
    const { isPending, mutateAsync } = useForgetPassword();
    const initialValues = {
        email: ""
    }
    const validationSchema = Yup.object({
        email: Yup.string().email("فرمت ایمیل معتبر نیست").required("وارد کردن ایمیل الزامی است")
    })
    const onSubmit = async (values: ForgotPasswordType) => {
        await mutateAsync(values, {
            onSuccess: (data) => {
                navigate("/verify-otp", { replace: true, state: { email: data.data.email, expires: data.data.expires } })
            }
        })
    }
    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={onSubmit}
        >
            <div dir="rtl" className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 via-slate-50 to-sky-100 px-4 py-10">
                <div className="w-full max-w-md rounded-3xl border border-white bg-white/90 p-7 shadow-2xl shadow-blue-900/10 backdrop-blur-sm sm:p-9">

                    {/* Header */}
                    <div className="mb-8 text-center">
                        <h1 className="text-2xl font-extrabold text-slate-800">
                            فراموشی رمز عبور
                        </h1>
                        <p className="mt-3 text-sm leading-7 text-slate-500">
                            ایمیل خود را وارد کنید تا لینک بازیابی رمز عبور برای شما ارسال شود.
                        </p>
                        <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-blue-600" />
                    </div>

                    {/* Form */}
                    <Form className="space-y-5">
                        <Input
                            type="email"
                            label="آدرس ایمیل"
                            name="email"
                            placeholder="example@gmail.com"
                        />

                        <button
                            type="submit"
                            className="w-full cursor-pointer rounded-xl bg-linear-to-l from-blue-500 to-blue-400 py-3.5 font-bold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-800 hover:to-blue-600 hover:shadow-xl"
                        >
                            {isPending ? <div className="flex items-center justify-center"><Loading size="20" /></div> : "بازیابی"}
                        </button>
                    </Form>

                    {/* Back to Login */}
                    <div className="mt-7 text-center">
                        <Link
                            to="/login"
                            className="text-sm font-bold text-blue-600 transition-colors hover:text-blue-800"
                        >
                            بازگشت به صفحه ورود
                        </Link>
                    </div>

                </div>
            </div>
        </Formik>
    );
}

export default ForgotPassword;
