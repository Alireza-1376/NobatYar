import { FaHeartPulse, } from "react-icons/fa6";
import SectionTitle from "./SectionTitle";
import { FaCheckCircle } from "react-icons/fa";

const features = [
    "دسترسی ساده به تخصص‌های پزشکی",
    "مشاهده اطلاعات پزشکان در یک محیط منظم",
    "تجربه کاربری مناسب در موبایل و دسکتاپ",
];

export default function AboutSection() {
    return (
        <section
            id="about"
            dir="rtl"
            className="py-16 sm:py-20"
        >
            <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">

                <div className="rounded-4xl bg-linear-to-br from-blue-50 to-white p-8 sm:p-12">
                    <div className="flex min-h-64 flex-col items-center justify-center rounded-3xl border border-blue-100 bg-white p-8 text-center shadow-xl shadow-blue-100/50">
                        <FaHeartPulse className="text-6xl text-[#1769E8]" />

                        <p className="mt-5 text-2xl font-black text-slate-800">
                            نوبت یار
                        </p>

                        <p className="mt-2 text-sm text-slate-500">
                            همراه شما برای دسترسی آسان‌تر به خدمات پزشکی
                        </p>
                    </div>
                </div>

                <div>
                    <SectionTitle
                        centered={false}
                        eyebrow="درباره نوبت یار"
                        title="راهی ساده‌تر برای دسترسی به خدمات درمانی"
                        description="نوبت یار با هدف ساده‌سازی مسیر جستجوی پزشک و ثبت نوبت طراحی شده است؛ تا بتوانید اطلاعات موردنیاز را یکجا ببینید و آگاهانه‌تر انتخاب کنید."
                    />

                    <ul className="space-y-4">
                        {features.map((feature) => (
                            <li
                                key={feature}
                                className="flex items-center gap-3 text-sm font-semibold text-slate-600"
                            >
                                <FaCheckCircle className="shrink-0 text-[#1769E8]" />
                                {feature}
                            </li>
                        ))}
                    </ul>
                </div>

            </div>
        </section>
    );
}
