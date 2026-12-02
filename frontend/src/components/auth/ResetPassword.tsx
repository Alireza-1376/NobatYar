import Input from "../../ui/Input";


function ResetPassword() {

    return (
        <div
            dir="rtl"
            className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 via-slate-50 to-sky-100 px-4 py-10"
        >
            <div className="w-full max-w-md rounded-3xl border border-white bg-white/90 p-7 shadow-2xl shadow-blue-900/10 sm:p-9">

                <div className="mb-8 text-center">
                    <h1 className="text-2xl font-extrabold text-slate-800">
                        تغییر رمز عبور
                    </h1>

                    <p className="mt-3 text-sm text-slate-500">
                        رمز عبور جدید خود را وارد کنید.
                    </p>

                    <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-blue-600" />
                </div>

                <form className="space-y-5">

                    <Input
                        label="رمز عبور جدید"
                        name="password"
                        placeholder="رمز عبور جدید"
                    />

                    <Input
                        label="تکرار رمز عبور"
                        name="password"
                        placeholder="تکرار رمز عبور جدید"
                    />

                    <button
                        type="submit"
                        className="w-full rounded-xl bg-linear-to-l from-blue-500 to-blue-400 py-3.5 font-bold text-white shadow-lg transition-all hover:from-blue-700 hover:to-blue-600 disabled:opacity-60"
                    >
                        ثبت رمز عبور جدید
                    </button>
                </form>

            </div>
        </div>
    );
}

export default ResetPassword;
