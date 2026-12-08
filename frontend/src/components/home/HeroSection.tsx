import {
    FaArrowLeft,
    FaCalendarCheck,
    FaUserDoctor,
    FaShieldHeart,
} from "react-icons/fa6";

type Props = {
    onAppointmentClick?: () => void;
    onDoctorsClick?: () => void;
};

export default function HeroSection({
    onAppointmentClick,
    onDoctorsClick,
}: Props) {
    return (
        <section
            id="home"
            dir="rtl"
            className="overflow-hidden bg-linear-to-l from-blue-50 via-white to-white"
        >
            <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">

                <div className="text-right">
                    <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-bold text-[#1769E8] shadow-sm">
                        <FaShieldHeart />
                        مراقبت بهتر، با انتخابی آگاهانه
                    </span>

                    <h1 className="mt-6 text-3xl font-black leading-[1.7] text-slate-800 sm:text-4xl lg:text-5xl">
                        سلامتی شما،
                        <br />
                        <span className="text-[#1769E8]">
                            اولویت همیشگی ماست
                        </span>
                    </h1>

                    <p className="mt-5 max-w-xl text-base leading-9 text-slate-600">
                        پزشک موردنظرتان را پیدا کنید، تخصص‌ها را بررسی کنید
                        و در چند قدم ساده برای دریافت نوبت اقدام کنید.
                    </p>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <button
                            onClick={onAppointmentClick}
                            className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#1769E8] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-700"
                        >
                            <FaCalendarCheck />
                            دریافت نوبت
                            <FaArrowLeft />
                        </button>

                        <button
                            onClick={onDoctorsClick}
                            className="rounded-xl border border-blue-100 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:bg-blue-50 hover:text-[#1769E8]"
                        >
                            مشاهده پزشکان
                        </button>
                    </div>

                    <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-slate-600">
                        <span className="flex items-center gap-2">
                            <FaUserDoctor className="text-[#1769E8]" />
                            انتخاب پزشک متناسب
                        </span>

                        <span className="flex items-center gap-2">
                            <FaCalendarCheck className="text-[#1769E8]" />
                            نوبت‌گیری آسان
                        </span>
                    </div>
                </div>

                <div className="relative mx-auto w-full max-w-lg px-4 py-6 sm:px-8">

                    <div className="absolute inset-8 rounded-[3rem] bg-blue-100/70 rotate-6"></div>
                    <div className="absolute inset-8 rounded-[3rem] bg-blue-50 -rotate-3"></div>

                    <div className="relative overflow-hidden rounded-[2.5rem] border-8 border-white bg-white shadow-2xl shadow-blue-200/60">

                        <img
                            src="/images/doctor.jpg"
                            alt="پزشک"
                            className="h-87.5 w-full object-cover object-center sm:h-112.5"
                        />

                        {/* لایه گرادیانت پایین عکس */}
                        <div className="absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-slate-900/30 to-transparent"></div>
                    </div>

                    <div className="absolute -bottom-1 right-0 flex items-center gap-3 rounded-2xl border border-blue-50 bg-white p-4 shadow-xl sm:right-0">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#1769E8]">
                            <FaShieldHeart className="text-2xl" />
                        </div>

                        <div>
                            <p className="text-sm font-black text-slate-800">
                                سلامت شما، اولویت ما
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                                همراه مطمئن شما در مسیر سلامتی
                            </p>
                        </div>
                    </div>

                    <div className="absolute -left-1 top-12 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1769E8] text-white shadow-lg shadow-blue-300">
                        <FaCalendarCheck className="text-2xl" />
                    </div>

                </div>

            </div>
        </section>
    );
}
