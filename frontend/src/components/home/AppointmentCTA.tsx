import { FaCalendarCheck, FaArrowLeft } from "react-icons/fa6";

type Props = {
    onClick?: () => void;
};

export default function AppointmentCTA({ onClick }: Props) {
    return (
        <section
            id="appointment"
            dir="rtl"
            className="px-4 py-8 sm:px-6 lg:px-8"
        >
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 overflow-hidden rounded-3xl bg-[#1769E8] px-6 py-10 text-center shadow-xl shadow-blue-200 sm:px-12 lg:flex-row lg:text-right">

                <div>
                    <span className="text-sm font-bold text-blue-100">
                        قدم بعدی را بردارید
                    </span>

                    <h2 className="mt-2 text-2xl font-black leading-relaxed text-white sm:text-3xl">
                        برای سلامتی خود وقت بگذارید
                    </h2>

                    <p className="mt-2 text-sm leading-7 text-blue-100">
                        پزشک موردنظرتان را پیدا کنید و درخواست نوبت خود را ثبت کنید.
                    </p>
                </div>

                <button
                    onClick={onClick}
                    className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-white px-6 py-4 text-sm font-extrabold text-[#1769E8] transition hover:-translate-y-0.5 hover:bg-blue-50"
                >
                    <FaCalendarCheck />
                    دریافت نوبت
                    <FaArrowLeft />
                </button>

            </div>
        </section>
    );
}
