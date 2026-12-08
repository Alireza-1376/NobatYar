import {
    FaHeart,
    FaShieldHeart,
    FaUserDoctor,
    FaCalendarCheck,
    FaClock,
    FaUsers,
    FaArrowLeft,
    FaStethoscope,
    FaHandHoldingMedical,
    FaCheck,
} from "react-icons/fa6";
import { Link } from "react-router-dom";

const values = [
    {
        icon: <FaHeart />,
        title: "سلامت در اولویت",
        description:
            "هدف ما ساده‌تر کردن مسیر دسترسی شما به خدمات پزشکی و مراقبت بهتر از سلامتی است.",
    },
    {
        icon: <FaShieldHeart />,
        title: "اعتماد و اطمینان",
        description:
            "تلاش می‌کنیم تجربه‌ای مطمئن و شفاف برای انتخاب پزشک و دریافت نوبت فراهم کنیم.",
    },
    {
        icon: <FaUserDoctor />,
        title: "دسترسی آسان",
        description:
            "امکان بررسی پزشکان و تخصص‌های مختلف را در یک محیط ساده و کاربردی فراهم کرده‌ایم.",
    },
];

const features = [
    {
        icon: <FaUserDoctor />,
        title: "انتخاب پزشک مناسب",
        description: "پزشکان را بر اساس تخصص و اطلاعاتشان بررسی و انتخاب کنید.",
    },
    {
        icon: <FaCalendarCheck />,
        title: "نوبت‌گیری آسان",
        description: "بدون نیاز به مراجعه حضوری، برای دریافت نوبت اقدام کنید.",
    },
    {
        icon: <FaClock />,
        title: "صرفه‌جویی در زمان",
        description: "فرآیند پیدا کردن پزشک و دریافت نوبت را ساده‌تر کنید.",
    },
    {
        icon: <FaHandHoldingMedical />,
        title: "تجربه بهتر درمان",
        description: "با اطلاعات مناسب، آگاهانه‌تر برای مراقبت از سلامتی تصمیم بگیرید.",
    },
];

export default function AboutPage() {
    return (
        <main dir="rtl" className="overflow-hidden bg-white">

            {/* Hero */}
            <section className="relative overflow-hidden bg-linear-to-l from-blue-50 via-white to-blue-50">
                <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl" />
                <div className="absolute -bottom-32 right-0 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />

                <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">

                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-bold text-[#1769E8] shadow-sm">
                            <FaHeart />
                            درباره نوبت‌یار
                        </span>

                        <h1 className="mt-6 text-3xl font-black leading-[1.8] text-slate-800 sm:text-4xl lg:text-5xl">
                            همراه شما برای
                            <span className="text-[#1769E8]"> انتخابی آگاهانه‌تر </span>
                            در مسیر سلامتی
                        </h1>

                        <p className="mt-5 text-sm leading-9 text-slate-600 sm:text-base">
                            نوبت‌یار با هدف ساده‌تر کردن دسترسی به خدمات پزشکی ایجاد شده است.
                            ما تلاش می‌کنیم پیدا کردن پزشک مناسب و دریافت نوبت را به تجربه‌ای
                            آسان‌تر و سریع‌تر تبدیل کنیم.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link
                                to="/doctor"
                                className="inline-flex items-center gap-3 rounded-xl bg-[#1769E8] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-700"
                            >
                                مشاهده پزشکان
                                <FaArrowLeft />
                            </Link>

                            <Link
                                to="/"
                                className="rounded-xl border border-blue-100 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:bg-blue-50"
                            >
                                صفحه اصلی
                            </Link>
                        </div>
                    </div>

                    {/* Image Frame */}
                    <div className="relative mx-auto w-full max-w-lg px-5 py-6">

                        <div className="absolute inset-8 rotate-6 rounded-[2.5rem] bg-blue-100" />
                        <div className="absolute inset-8 -rotate-3 rounded-[2.5rem] bg-blue-50" />

                        <div className="relative overflow-hidden rounded-[2.5rem] border-8 border-white bg-white shadow-2xl shadow-blue-200/60">
                            <img
                                src="/images/doctors.jpg"
                                alt="تیم پزشکی و مراقبت سلامت"
                                className="h-80 w-full object-cover sm:h-105"
                            />
                        </div>

                        <div className="absolute -bottom-1 right-0 flex items-center gap-3 rounded-2xl border border-blue-50 bg-white p-4 shadow-xl">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl text-[#1769E8]">
                                <FaShieldHeart />
                            </div>
                            <div>
                                <p className="text-sm font-black text-slate-800">
                                    سلامتی شما مهم است
                                </p>
                                <p className="mt-1 text-xs text-slate-500">
                                    همراه شما در مسیر سلامتی
                                </p>
                            </div>
                        </div>

                        <div className="absolute -left-1 top-12 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1769E8] text-2xl text-white shadow-lg shadow-blue-300">
                            <FaHeart />
                        </div>
                    </div>
                </div>
            </section>

            {/* Introduction */}
            <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
                <div className="grid items-center gap-12 lg:grid-cols-2">

                    <div>
                        <span className="text-sm font-bold text-[#1769E8]">
                            داستان ما
                        </span>

                        <h2 className="mt-4 text-2xl font-black leading-relaxed text-slate-800 sm:text-3xl">
                            نوبت‌یار؛ راهی ساده‌تر برای دسترسی به خدمات پزشکی
                        </h2>

                        <p className="mt-5 text-sm leading-9 text-slate-600">
                            پیدا کردن پزشک مناسب و هماهنگی برای دریافت نوبت ممکن است زمان‌بر
                            باشد. نوبت‌یار با هدف کاهش این دشواری‌ها طراحی شده تا کاربران
                            بتوانند در یک محیط ساده، پزشکان و تخصص‌های مختلف را بررسی کنند
                            و برای دریافت نوبت اقدام کنند.
                        </p>

                        <p className="mt-4 text-sm leading-9 text-slate-600">
                            باور داریم دسترسی آسان‌تر به اطلاعات پزشکی و امکان انتخاب آگاهانه،
                            می‌تواند تجربه بهتری از دریافت خدمات درمانی ایجاد کند.
                        </p>

                        <div className="mt-7 space-y-4">
                            {[
                                "محیط ساده و کاربرپسند",
                                "دسترسی به تخصص‌های مختلف",
                                "فرآیند آسان جست‌وجو و نوبت‌گیری",
                            ].map((item) => (
                                <div key={item} className="flex items-center gap-3">
                                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-50 text-[#1769E8]">
                                        <FaCheck className="text-xs" />
                                    </span>
                                    <span className="text-sm font-semibold text-slate-700">
                                        {item}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="rounded-3xl bg-blue-50 p-6">
                            <FaUserDoctor className="text-3xl text-[#1769E8]" />
                            <h3 className="mt-5 text-lg font-black text-slate-800">
                                پزشکان متخصص
                            </h3>
                            <p className="mt-2 text-sm leading-7 text-slate-500">
                                بررسی پزشکان بر اساس تخصص
                            </p>
                        </div>

                        <div className="mt-10 rounded-3xl bg-slate-50 p-6">
                            <FaCalendarCheck className="text-3xl text-[#1769E8]" />
                            <h3 className="mt-5 text-lg font-black text-slate-800">
                                نوبت‌گیری آسان
                            </h3>
                            <p className="mt-2 text-sm leading-7 text-slate-500">
                                دسترسی راحت‌تر به نوبت پزشک
                            </p>
                        </div>

                        <div className="rounded-3xl bg-slate-50 p-6">
                            <FaUsers className="text-3xl text-[#1769E8]" />
                            <h3 className="mt-5 text-lg font-black text-slate-800">
                                تجربه کاربری بهتر
                            </h3>
                            <p className="mt-2 text-sm leading-7 text-slate-500">
                                طراحی ساده و قابل استفاده
                            </p>
                        </div>

                        <div className="mt-10 rounded-3xl bg-blue-50 p-6">
                            <FaStethoscope className="text-3xl text-[#1769E8]" />
                            <h3 className="mt-5 text-lg font-black text-slate-800">
                                تخصص‌های متنوع
                            </h3>
                            <p className="mt-2 text-sm leading-7 text-slate-500">
                                جست‌وجوی تخصص موردنظر
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="bg-slate-50 py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="mx-auto mb-12 max-w-2xl text-center">
                        <span className="text-sm font-bold text-[#1769E8]">
                            ارزش‌های ما
                        </span>
                        <h2 className="mt-3 text-2xl font-black text-slate-800 sm:text-3xl">
                            چیزهایی که برای ما اهمیت دارند
                        </h2>
                        <p className="mt-4 text-sm leading-8 text-slate-500">
                            تلاش می‌کنیم خدماتی ساده، قابل اعتماد و در دسترس ارائه دهیم.
                        </p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-3">
                        {values.map((value) => (
                            <div
                                key={value.title}
                                className="rounded-2xl border border-slate-100 bg-white p-7 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100/50"
                            >
                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-[#1769E8]">
                                    {value.icon}
                                </div>

                                <h3 className="mt-5 text-lg font-black text-slate-800">
                                    {value.title}
                                </h3>

                                <p className="mt-3 text-sm leading-8 text-slate-500">
                                    {value.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
                <div className="mb-12 text-center">
                    <span className="text-sm font-bold text-[#1769E8]">
                        چرا نوبت‌یار؟
                    </span>
                    <h2 className="mt-3 text-2xl font-black text-slate-800 sm:text-3xl">
                        تجربه‌ای ساده‌تر برای نوبت‌گیری
                    </h2>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature) => (
                        <div
                            key={feature.title}
                            className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:border-blue-100 hover:shadow-lg"
                        >
                            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-2xl text-[#1769E8]">
                                {feature.icon}
                            </div>

                            <h3 className="mt-5 font-black text-slate-800">
                                {feature.title}
                            </h3>

                            <p className="mt-3 text-sm leading-8 text-slate-500">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
                <div className="relative overflow-hidden rounded-3xl bg-[#1769E8] px-6 py-12 text-center text-white sm:px-12">
                    <div className="absolute -left-16 -top-20 h-64 w-64 rounded-full bg-white/10" />
                    <div className="absolute -bottom-32 -right-10 h-64 w-64 rounded-full bg-white/10" />

                    <div className="relative">
                        <FaHeart className="mx-auto text-4xl text-blue-100" />

                        <h2 className="mt-5 text-2xl font-black sm:text-3xl">
                            برای سلامتی خود یک قدم بردارید
                        </h2>

                        <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-blue-100">
                            پزشک موردنظر خود را پیدا کنید و برای دریافت نوبت اقدام کنید.
                        </p>

                        <Link
                            to="/doctor"
                            className="mt-7 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-3.5 text-sm font-black text-[#1769E8] shadow-lg transition hover:-translate-y-1 hover:bg-blue-50"
                        >
                            مشاهده پزشکان
                            <FaArrowLeft />
                        </Link>
                    </div>
                </div>
            </section>

        </main>
    );
}
