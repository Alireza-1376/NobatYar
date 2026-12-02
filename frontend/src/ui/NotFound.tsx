
import { Link } from "react-router-dom";

function NotFound() {
    return (
        <div
            dir="rtl"
            className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 via-slate-50 to-sky-100 px-4 py-10"
        >
            <div className="w-full max-w-lg rounded-3xl border border-white bg-white/90 p-8 text-center shadow-2xl shadow-blue-900/10 backdrop-blur-sm sm:p-12">

                {/* 404 */}
                <h1 className="text-7xl font-extrabold tracking-tight text-blue-600 sm:text-8xl">
                    404
                </h1>

                <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-blue-600" />

                {/* Description */}
                <h2 className="mt-6 text-xl font-bold text-slate-800 sm:text-2xl">
                    صفحه مورد نظر پیدا نشد!
                </h2>

                <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-slate-500">
                    متأسفانه صفحه‌ای که به دنبال آن هستید وجود ندارد
                    یا ممکن است آدرس آن تغییر کرده باشد.
                </p>

                {/* Back Button */}
                <Link
                    to="/"
                    className="mt-8 inline-flex w-full items-center justify-center rounded-xl bg-linear-to-l from-blue-500 to-blue-400 px-6 py-3.5 font-bold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-800 hover:to-blue-600 hover:shadow-xl hover:shadow-blue-500/30 active:translate-y-0 sm:w-auto sm:min-w-48"
                >
                    بازگشت به صفحه اصلی
                </Link>

                {/* Footer */}
                <p className="mt-8 text-xs text-slate-400">
                    سامانه نوبت‌دهی پزشکی
                </p>

            </div>
        </div>
    );
}

export default NotFound;
