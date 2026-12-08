import {
    FaMagnifyingGlass,
    FaUserDoctor,
    FaCalendarCheck,
} from "react-icons/fa6";

import SectionTitle from "./SectionTitle";

const steps = [
    {
        n: "۰۱",
        title: "جستجوی پزشک",
        text: "تخصص یا پزشک موردنظرتان را جستجو کنید.",
        icon: FaMagnifyingGlass,
    },
    {
        n: "۰۲",
        title: "انتخاب پزشک",
        text: "اطلاعات و زمان‌های قابل رزرو را بررسی کنید.",
        icon: FaUserDoctor,
    },
    {
        n: "۰۳",
        title: "ثبت نوبت",
        text: "زمان مناسب را انتخاب و درخواست نوبت را ثبت کنید.",
        icon: FaCalendarCheck,
    },
];

export default function HowItWorksSection() {
    return (
        <section
            dir="rtl"
            className="bg-blue-50/60 py-16 sm:py-20"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionTitle
                    title="در سه قدم، نوبت خود را ثبت کنید"
                    description="فرآیندی ساده و روشن برای پیدا کردن پزشک و ثبت درخواست نوبت."
                />

                <div className="grid gap-5 md:grid-cols-3">
                    {steps.map(({ n, title, text, icon: Icon }) => (
                        <div
                            key={n}
                            className="rounded-2xl border border-blue-100 bg-white p-7 text-center shadow-sm"
                        >
                            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-[#1769E8]">
                                <Icon />
                            </span>

                            <span className="mt-5 block text-xs font-extrabold tracking-widest text-blue-400">
                                مرحله {n}
                            </span>

                            <h3 className="mt-2 text-lg font-extrabold text-slate-800">
                                {title}
                            </h3>

                            <p className="mt-2 text-sm leading-7 text-slate-500">
                                {text}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
