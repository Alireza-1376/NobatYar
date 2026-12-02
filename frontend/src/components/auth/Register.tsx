import Input from "../../ui/Input";

function Register() {

    return (
        <div
            dir="rtl"
            className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 via-slate-50 to-sky-100 px-4 py-10"
        >
            <div className="w-full max-w-md rounded-3xl border border-white bg-white/90 p-7 shadow-2xl shadow-blue-900/10 backdrop-blur-sm sm:p-9">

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
                <form className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <Input
                                label="نام"
                                name="text"
                                placeholder="نام"
                            />
                        </div>
                        <div>
                            <Input
                                label="نام خانوادگی"
                                name="text"
                                placeholder="نام خانوادگی"
                            />
                        </div>
                    </div>

                    <div>
                        <Input
                            label="شماره موبایل"
                            name="tel"
                            placeholder="09123456789"
                        />
                    </div>

                    <div>
                        <Input
                            label="ایمیل"
                            name="email"
                            placeholder="example@gmail.com"
                        />
                    </div>

                    <div>
                        <Input
                            label="رمز عبور"
                            name="password"
                            placeholder="رمز عبور خود را وارد کنید"
                        />
                    </div>

                    <div>
                        <Input
                            label="تکرار رمز عبور"
                            name="password"
                            placeholder="رمز عبور را مجدداً وارد کنید"
                        />
                    </div>
                    <button type="submit" className="group mt-3 w-full rounded-xl bg-linear-to-l from-blue-500 cursor-pointer to-blue-400 py-3.5 font-bold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-800 hover:to-blue-600 hover:shadow-xl hover:shadow-blue-500/30 active:translate-y-0">
                        ثبت نام
                    </button>
                </form>

                {/* Login Link */}
                <p className="mt-7 text-center text-sm text-slate-500">
                    قبلاً ثبت نام کرده‌اید؟

                    <a
                        href="/login"
                        className="mr-1 font-bold text-blue-600 transition-colors hover:text-blue-600"
                    >
                        ورود به حساب
                    </a>
                </p>

                {/* Footer */}
                <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400">
                    <span>🔒</span>
                    اطلاعات شما به صورت امن نگهداری می‌شود
                </div>

            </div>
        </div>
    );
}

export default Register;