import { useState } from "react";
import {
    FaPhone,
    FaEnvelope,
    FaLocationDot,
    FaClock,
    FaHeadset,
    FaPaperPlane,
    FaUser,
    FaMessage,
} from "react-icons/fa6";
import toast from "react-hot-toast";
import { FaCheckCircle, FaQuestionCircle } from "react-icons/fa";

type ContactForm = {
    name: string;
    email: string;
    subject: string;
    message: string;
};

const contactItems = [
    {
        icon: <FaPhone />,
        title: "شماره تماس",
        value: "۰۲۱-۱۲۳۴۵۶۷۸",
        description: "برای ارتباط تلفنی با ما",
    },
    {
        icon: <FaEnvelope />,
        title: "ایمیل",
        value: "info@example.com",
        description: "برای ارسال درخواست و پیشنهاد",
    },
    {
        icon: <FaLocationDot />,
        title: "آدرس",
        value: "تهران، آدرس دفتر مرکزی",
        description: "محل استقرار مجموعه نوبت‌یار",
    },
    {
        icon: <FaClock />,
        title: "ساعات پاسخ‌گویی",
        value: "شنبه تا پنجشنبه",
        description: "از ساعت ۹ صبح تا ۶ عصر",
    },
];

export default function ContactPage() {
    const [form, setForm] = useState<ContactForm>({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!form.name.trim() || !form.email.trim() ||
            !form.subject.trim() || !form.message.trim()) {
            toast.error("لطفاً تمام فیلدها را تکمیل کنید.");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(form.email)) {
            toast.error("لطفاً یک ایمیل معتبر وارد کنید.");
            return;
        }

        try {
            setLoading(true);

            // TODO: اطلاعات فرم را به API بک‌اند ارسال کنید.

            console.log("Contact form:", form);

            toast.success("پیام شما با موفقیت ثبت شد.");

            setForm({
                name: "",
                email: "",
                subject: "",
                message: "",
            });
        } catch {
            toast.error("ارسال پیام با مشکل مواجه شد.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main dir="rtl" className="overflow-hidden bg-slate-50">

            {/* Hero Section */}
            <section className="relative overflow-hidden bg-linear-to-l from-blue-50 via-white to-blue-50">

                <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl" />
                <div className="absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />

                <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">

                    <div className="max-w-2xl">
                        <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-bold text-[#1769E8] shadow-sm">
                            <FaHeadset />
                            ارتباط با نوبت‌یار
                        </span>

                        <h1 className="mt-6 text-3xl font-black leading-[1.8] text-slate-800 sm:text-4xl lg:text-5xl">
                            ما همیشه آماده
                            <span className="text-[#1769E8]"> شنیدن صدای شما </span>
                            هستیم
                        </h1>

                        <p className="mt-5 text-sm leading-9 text-slate-600 sm:text-base">
                            اگر سؤال، پیشنهاد یا انتقادی دارید، خوشحال می‌شویم
                            با ما در میان بگذارید. تیم پشتیبانی نوبت‌یار
                            برای پاسخ‌گویی به شما آماده است.
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact Cards */}
            <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

                    {contactItems.map((item) => (
                        <div
                            key={item.title}
                            className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-100/50"
                        >
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-[#1769E8]">
                                {item.icon}
                            </div>

                            <h3 className="mt-5 font-black text-slate-800">
                                {item.title}
                            </h3>

                            <p className="mt-2 text-sm font-bold text-[#1769E8]">
                                {item.value}
                            </p>

                            <p className="mt-2 text-xs leading-7 text-slate-500">
                                {item.description}
                            </p>
                        </div>
                    ))}

                </div>
            </section>

            {/* Form and Support */}
            <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-5 lg:px-8">

                {/* Contact Form */}
                <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9 lg:col-span-3">

                    <div className="mb-8">
                        <span className="text-sm font-bold text-[#1769E8]">
                            فرم ارتباط با ما
                        </span>

                        <h2 className="mt-3 text-2xl font-black text-slate-800">
                            پیام خود را ارسال کنید
                        </h2>

                        <p className="mt-3 text-sm leading-8 text-slate-500">
                            اطلاعات خود را وارد کنید تا بتوانیم با شما ارتباط برقرار کنیم.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* Name */}
                        <div>
                            <label className="mb-2 block text-sm font-bold text-slate-700">
                                نام و نام خانوادگی
                            </label>

                            <div className="relative">
                                <FaUser className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />

                                <input
                                    type="text"
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    placeholder="نام خود را وارد کنید"
                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pr-11 pl-4 text-sm outline-none transition focus:border-[#1769E8] focus:bg-white focus:ring-4 focus:ring-blue-50"
                                    required
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div>
                            <label className="mb-2 block text-sm font-bold text-slate-700">
                                آدرس ایمیل
                            </label>

                            <div className="relative">
                                <FaEnvelope className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />

                                <input
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="example@gmail.com"
                                    dir="ltr"
                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pr-11 pl-4 text-left text-sm outline-none transition focus:border-[#1769E8] focus:bg-white focus:ring-4 focus:ring-blue-50"
                                    required
                                />
                            </div>
                        </div>

                        {/* Subject */}
                        <div>
                            <label className="mb-2 block text-sm font-bold text-slate-700">
                                موضوع پیام
                            </label>

                            <input
                                type="text"
                                name="subject"
                                value={form.subject}
                                onChange={handleChange}
                                placeholder="موضوع پیام خود را بنویسید"
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-[#1769E8] focus:bg-white focus:ring-4 focus:ring-blue-50"
                                required
                            />
                        </div>

                        {/* Message */}
                        <div>
                            <label className="mb-2 block text-sm font-bold text-slate-700">
                                متن پیام
                            </label>

                            <div className="relative">
                                <FaMessage className="absolute right-4 top-4 text-slate-400" />

                                <textarea
                                    name="message"
                                    value={form.message}
                                    onChange={handleChange}
                                    rows={5}
                                    placeholder="پیام خود را اینجا بنویسید..."
                                    className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 py-3.5 pr-11 pl-4 text-sm leading-8 outline-none transition focus:border-[#1769E8] focus:bg-white focus:ring-4 focus:ring-blue-50"
                                    required
                                />
                            </div>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#1769E8] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <FaPaperPlane />
                            {loading ? "در حال ارسال..." : "ارسال پیام"}
                        </button>

                    </form>
                </div>

                {/* Support Information */}
                <div className="flex flex-col gap-6 lg:col-span-2">

                    <div className="relative overflow-hidden rounded-3xl bg-[#1769E8] p-7 text-white shadow-xl shadow-blue-200/50 sm:p-9">

                        <div className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-white/10" />

                        <div className="relative">
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-3xl">
                                <FaHeadset />
                            </div>

                            <h2 className="mt-7 text-2xl font-black">
                                همراه شما هستیم
                            </h2>

                            <p className="mt-4 text-sm leading-9 text-blue-100">
                                اگر در استفاده از خدمات نوبت‌یار با مشکلی مواجه شده‌اید
                                یا برای دریافت نوبت به راهنمایی نیاز دارید، از راه‌های
                                ارتباطی معرفی‌شده با ما تماس بگیرید.
                            </p>

                            <div className="mt-8 space-y-4 border-t border-white/20 pt-6">

                                <div className="flex items-center gap-3">
                                    <FaPhone />
                                    <span dir="ltr">021-12345678</span>
                                </div>

                                <div className="flex items-center gap-3">
                                    <FaEnvelope />
                                    <span>info@example.com</span>
                                </div>

                            </div>
                        </div>
                    </div>

                    {/* Working Hours */}
                    <div className="rounded-3xl border border-slate-100 bg-white p-7 shadow-sm sm:p-9">

                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-[#1769E8]">
                            <FaClock />
                        </div>

                        <h3 className="mt-5 text-lg font-black text-slate-800">
                            ساعات پاسخ‌گویی
                        </h3>

                        <div className="mt-5 space-y-4 text-sm">

                            <div className="flex justify-between border-b border-slate-100 pb-4">
                                <span className="text-slate-500">شنبه تا چهارشنبه</span>
                                <span className="font-bold text-slate-700">
                                    ۹ تا ۱۸
                                </span>
                            </div>

                            <div className="flex justify-between border-b border-slate-100 pb-4">
                                <span className="text-slate-500">پنجشنبه</span>
                                <span className="font-bold text-slate-700">
                                    ۹ تا ۱۴
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-slate-500">جمعه</span>
                                <span className="font-bold text-rose-500">
                                    تعطیل
                                </span>
                            </div>

                        </div>
                    </div>
                </div>

            </section>

            {/* FAQ CTA */}
            <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">

                <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-blue-100 bg-blue-50 p-7 text-center sm:flex-row sm:text-right sm:p-10">

                    <div className="flex flex-col items-center gap-4 sm:flex-row">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-2xl text-[#1769E8] shadow-sm">
                            <FaQuestionCircle />
                        </div>

                        <div>
                            <h3 className="text-lg font-black text-slate-800">
                                هنوز سؤالی دارید؟
                            </h3>
                            <p className="mt-2 text-sm leading-7 text-slate-500">
                                پیام خود را برای ما ارسال کنید تا راهنمایی‌تان کنیم.
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 text-sm font-bold text-[#1769E8]">
                        <FaCheckCircle />
                        منتظر شنیدن صدای شما هستیم
                    </div>

                </div>
            </section>

        </main>
    );
}
