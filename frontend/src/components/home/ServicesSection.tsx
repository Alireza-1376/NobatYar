import {
    FaHeartPulse,
    FaTooth,
    FaBrain,
    FaEye,
    FaBaby,
    FaBone,
    FaArrowLeft,
} from "react-icons/fa6";

import SectionTitle from "./SectionTitle";

const services = [
    {
        title: "قلب و عروق",
        detail: "بررسی و مراقبت سلامت قلب",
        icon: FaHeartPulse,
    },
    {
        title: "دندان‌پزشکی",
        detail: "خدمات پیشگیری و درمان دهان",
        icon: FaTooth,
    },
    {
        title: "مغز و اعصاب",
        detail: "ارزیابی و درمان بیماری‌های عصبی",
        icon: FaBrain,
    },
    {
        title: "چشم‌پزشکی",
        detail: "معاینه و مراقبت بینایی",
        icon: FaEye,
    },
    {
        title: "زنان و زایمان",
        detail: "مراقبت سلامت بانوان",
        icon: FaBaby,
    },
    {
        title: "ارتوپدی",
        detail: "مراقبت استخوان و مفاصل",
        icon: FaBone,
    },
];

type Props = {
    onServiceClick?: (service: string) => void;
};

export default function ServicesSection({
    onServiceClick,
}: Props) {
    return (
        <section
            id="services"
            dir="rtl"
            className="bg-slate-50/70 py-16 sm:py-20"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionTitle
                    title="خدمات پزشکی، متناسب با نیاز شما"
                    description="حوزه موردنظرتان را انتخاب کنید و برای پیدا کردن پزشک مناسب اقدام کنید."
                />

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {services.map(({ title, detail, icon: Icon }) => (
                        <button
                            key={title}
                            onClick={() => onServiceClick?.(title)}
                            className="group flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-5 text-right shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-100/50"
                        >
                            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-[#1769E8] transition group-hover:bg-[#1769E8] group-hover:text-white">
                                <Icon />
                            </span>

                            <span className="min-w-0 flex-1">
                                <span className="block font-extrabold text-slate-800">
                                    {title}
                                </span>

                                <span className="mt-1 block text-sm leading-6 text-slate-500">
                                    {detail}
                                </span>
                            </span>

                            <FaArrowLeft className="text-sm text-blue-300 transition group-hover:-translate-x-1 group-hover:text-[#1769E8]" />
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}
