import {
    FaHeartPulse,
} from "react-icons/fa6";

export default function Footer() {
    return (
        <footer
            dir="rtl"
            className="border-t border-slate-100 bg-white"
        >
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-7 text-center sm:flex-row sm:px-6 sm:text-right lg:px-8">

                <a
                    href="#home"
                    className="flex items-center gap-2 text-xl font-black text-[#1769E8]"
                >
                    <FaHeartPulse />
                    نوبت یار
                </a>

                <p className="text-xs text-slate-400">
                    © تمامی حقوق این وب‌سایت محفوظ است.
                </p>

            </div>
        </footer>
    );
}