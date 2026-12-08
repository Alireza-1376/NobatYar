import { useMemo, useState } from "react";
import { FaSearch } from "react-icons/fa";
import {
    FaUserDoctor,
    FaStar,
    FaCalendarCheck,
    FaArrowLeft,
    FaFilter,
    FaClock,
    FaStethoscope,
} from "react-icons/fa6";

type Doctor = {
    id: number;
    name: string;
    specialty: string;
    experience: number;
    rating: number;
    reviews: number;
    price: string;
    image: string;
    available: boolean;
};

type Props = {
    onAppointmentClick?: (doctor: Doctor) => void;
    onProfileClick?: (doctor: Doctor) => void;
};

const doctors: Doctor[] = [
    {
        id: 1,
        name: "دکتر علی رضایی",
        specialty: "قلب و عروق",
        experience: 12,
        rating: 4.9,
        reviews: 128,
        price: "۳۵۰ هزار تومان",
        image: "/images/doctors/doctor-1.jpg",
        available: true,
    },
    {
        id: 2,
        name: "دکتر سارا محمدی",
        specialty: "پوست و مو",
        experience: 9,
        rating: 4.8,
        reviews: 96,
        price: "۳۰۰ هزار تومان",
        image: "/images/doctors/doctor-2.jpg",
        available: true,
    },
    {
        id: 3,
        name: "دکتر محمد کریمی",
        specialty: "مغز و اعصاب",
        experience: 15,
        rating: 4.9,
        reviews: 154,
        price: "۴۰۰ هزار تومان",
        image: "/images/doctors/doctor-3.jpg",
        available: false,
    },
    {
        id: 4,
        name: "دکتر نرگس احمدی",
        specialty: "زنان و زایمان",
        experience: 11,
        rating: 4.7,
        reviews: 87,
        price: "۳۲۰ هزار تومان",
        image: "/images/doctors/doctor-4.jpg",
        available: true,
    },
    {
        id: 5,
        name: "دکتر امیر حسینی",
        specialty: "ارتوپدی",
        experience: 14,
        rating: 4.8,
        reviews: 112,
        price: "۳۸۰ هزار تومان",
        image: "/images/doctors/doctor-5.jpg",
        available: true,
    },
    {
        id: 6,
        name: "دکتر مریم موسوی",
        specialty: "کودکان",
        experience: 8,
        rating: 4.9,
        reviews: 103,
        price: "۲۸۰ هزار تومان",
        image: "/images/doctors/doctor-6.jpg",
        available: true,
    },
];

const specialties = [
    "همه تخصص‌ها",
    "قلب و عروق",
    "پوست و مو",
    "مغز و اعصاب",
    "زنان و زایمان",
    "ارتوپدی",
    "کودکان",
];

export default function DoctorsPage({
    onAppointmentClick,
    onProfileClick,
}: Props) {
    const [search, setSearch] = useState("");
    const [specialty, setSpecialty] = useState("همه تخصص‌ها");

    const filteredDoctors = useMemo(() => {
        return doctors.filter((doctor) => {
            const matchesSearch =
                doctor.name.includes(search.trim()) ||
                doctor.specialty.includes(search.trim());

            const matchesSpecialty =
                specialty === "همه تخصص‌ها" ||
                doctor.specialty === specialty;

            return matchesSearch && matchesSpecialty;
        });
    }, [search, specialty]);

    return (
        <main dir="rtl" className="min-h-screen bg-slate-50">

            {/* Hero */}
            <section className="relative overflow-hidden bg-linear-to-l from-blue-50 via-white to-blue-50">
                <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />
                <div className="absolute -bottom-32 right-0 h-72 w-72 rounded-full bg-blue-100/50 blur-3xl" />

                <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
                    <div className="max-w-2xl text-right">

                        <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-bold text-[#1769E8] shadow-sm">
                            <FaUserDoctor />
                            پزشکان نوبت‌یار
                        </span>

                        <h1 className="mt-6 text-3xl font-black leading-relaxed text-slate-800 sm:text-4xl lg:text-5xl">
                            بهترین پزشک را
                            <span className="text-[#1769E8]"> برای سلامتی خود </span>
                            انتخاب کنید
                        </h1>

                        <p className="mt-5 text-sm leading-9 text-slate-600 sm:text-base">
                            پزشکان متخصص را بررسی کنید، نظرات بیماران را بخوانید
                            و در کوتاه‌ترین زمان نوبت خود را رزرو کنید.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-6 text-sm font-semibold text-slate-600">
                            <span className="flex items-center gap-2">
                                <FaUserDoctor className="text-[#1769E8]" />
                                پزشکان متخصص
                            </span>
                            <span className="flex items-center gap-2">
                                <FaCalendarCheck className="text-[#1769E8]" />
                                نوبت‌گیری آسان
                            </span>
                            <span className="flex items-center gap-2">
                                <FaStar className="text-amber-400" />
                                بررسی امتیاز پزشکان
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Doctors */}
            <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">

                <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <h2 className="text-2xl font-black text-slate-800">
                            پزشکان متخصص
                        </h2>
                        <p className="mt-2 text-sm text-slate-500">
                            پزشک موردنظر خود را جست‌وجو و انتخاب کنید.
                        </p>
                    </div>

                    <span className="w-fit rounded-xl bg-blue-50 px-4 py-2 text-sm font-bold text-[#1769E8]">
                        {filteredDoctors.length} پزشک یافت شد
                    </span>
                </div>

                {/* Search and Filter */}
                <div className="mb-9 grid gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm md:grid-cols-[1fr_260px]">

                    <div className="relative">
                        <FaSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="نام پزشک یا تخصص موردنظر را وارد کنید..."
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pr-11 pl-4 text-sm outline-none transition focus:border-[#1769E8] focus:bg-white focus:ring-4 focus:ring-blue-50"
                        />
                    </div>

                    <div className="relative">
                        <FaFilter className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />

                        <select
                            value={specialty}
                            onChange={(e) => setSpecialty(e.target.value)}
                            className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-3.5 pr-11 pl-4 text-sm text-slate-700 outline-none transition focus:border-[#1769E8] focus:ring-4 focus:ring-blue-50"
                        >
                            {specialties.map((item) => (
                                <option key={item} value={item}>
                                    {item}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Doctor Cards */}
                {filteredDoctors.length > 0 ? (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                        {filteredDoctors.map((doctor) => (
                            <article
                                key={doctor.id}
                                className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100/60"
                            >
                                {/* Image */}
                                <div className="relative h-64 overflow-hidden bg-blue-50">
                                    <img
                                        src={doctor.image}
                                        alt={doctor.name}
                                        className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                                    />

                                    <span
                                        className={`absolute right-4 top-4 rounded-full px-3 py-1.5 text-xs font-bold ${doctor.available
                                            ? "bg-emerald-50 text-emerald-600"
                                            : "bg-slate-100 text-slate-500"
                                            }`}
                                    >
                                        {doctor.available ? "پذیرش نوبت" : "فعلاً نوبت ندارد"}
                                    </span>

                                    <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-lg bg-white/95 px-3 py-2 text-sm font-bold text-slate-800 shadow">
                                        <FaStar className="text-amber-400" />
                                        {doctor.rating}
                                        <span className="text-xs font-normal text-slate-400">
                                            ({doctor.reviews} نظر)
                                        </span>
                                    </div>
                                </div>

                                {/* Details */}
                                <div className="p-5">

                                    <div className="mb-4">
                                        <h3 className="text-lg font-black text-slate-800 transition group-hover:text-[#1769E8]">
                                            {doctor.name}
                                        </h3>

                                        <div className="mt-2 flex items-center gap-2 text-sm font-semibold text-[#1769E8]">
                                            <FaStethoscope />
                                            {doctor.specialty}
                                        </div>
                                    </div>

                                    <div className="mb-5 flex items-center justify-between border-y border-slate-100 py-4 text-xs text-slate-500">
                                        <span className="flex items-center gap-2">
                                            <FaClock className="text-[#1769E8]" />
                                            {doctor.experience} سال سابقه
                                        </span>

                                        <span className="font-bold text-slate-700">
                                            {doctor.price}
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-2 gap-3">
                                        <button
                                            onClick={() => onProfileClick?.(doctor)}
                                            className="rounded-xl border border-blue-100 px-3 py-3 text-sm font-bold text-[#1769E8] transition hover:bg-blue-50"
                                        >
                                            مشاهده پروفایل
                                        </button>

                                        <button
                                            disabled={!doctor.available}
                                            onClick={() => onAppointmentClick?.(doctor)}
                                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1769E8] px-3 py-3 text-sm font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                                        >
                                            دریافت نوبت
                                            <FaArrowLeft />
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}

                    </div>
                ) : (
                    <div className="rounded-2xl border border-dashed border-slate-200 bg-white px-4 py-16 text-center">
                        <FaUserDoctor className="mx-auto text-4xl text-slate-300" />
                        <h3 className="mt-4 text-lg font-bold text-slate-700">
                            پزشکی پیدا نشد!
                        </h3>
                        <p className="mt-2 text-sm text-slate-500">
                            لطفاً نام پزشک یا تخصص دیگری را جست‌وجو کنید.
                        </p>
                    </div>
                )}
            </section>

            {/* Bottom CTA */}
            <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
                <div className="relative overflow-hidden rounded-3xl bg-[#1769E8] px-6 py-10 text-center text-white sm:px-12">
                    <div className="absolute -left-12 -top-20 h-56 w-56 rounded-full bg-white/10" />
                    <div className="relative">
                        <h2 className="text-2xl font-black">
                            هنوز پزشک موردنظر خود را پیدا نکرده‌اید؟
                        </h2>
                        <p className="mt-3 text-sm leading-8 text-blue-100">
                            تخصص موردنیاز خود را جست‌وجو کنید و با خیال راحت نوبت بگیرید.
                        </p>
                    </div>
                </div>
            </section>

        </main>
    );
}
