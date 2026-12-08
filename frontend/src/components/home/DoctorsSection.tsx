import {
    FaUserDoctor,
    FaStar,
    FaArrowLeft,
} from "react-icons/fa6";

import SectionTitle from "./SectionTitle";

export type Doctor = {
    id: string | number;
    name: string;
    specialty: string;
    rating?: string;
    experience?: string;
    image?: string;
};

const samples: Doctor[] = [
    {
        id: 1,
        name: "دکتر نام پزشک",
        specialty: "متخصص قلب و عروق",
        rating: "۴.۹",
        experience: "۱۰ سال تجربه",
    },
    {
        id: 2,
        name: "دکتر نام پزشک",
        specialty: "متخصص داخلی",
        rating: "۴.۸",
        experience: "۸ سال تجربه",
    },
    {
        id: 3,
        name: "دکتر نام پزشک",
        specialty: "متخصص پوست و مو",
        rating: "۴.۹",
        experience: "۱۲ سال تجربه",
    },
];

type Props = {
    doctors?: Doctor[];
    onDoctorClick?: (doctor: Doctor) => void;
    onAllDoctorsClick?: () => void;
};

export default function DoctorsSection({
    doctors = samples,
    onDoctorClick,
    onAllDoctorsClick,
}: Props) {
    return (
        <section
            id="doctors"
            dir="rtl"
            className="py-16 sm:py-20"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionTitle
                    title="پزشک مورد اعتماد خود را پیدا کنید"
                    description="پروفایل پزشکان را بررسی کنید و با توجه به تخصص موردنیازتان انتخاب کنید."
                    action={
                        <button
                            onClick={onAllDoctorsClick}
                            className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-[#1769E8] hover:text-blue-800"
                        >
                            مشاهده همه پزشکان
                            <FaArrowLeft />
                        </button>
                    }
                />

                <div className="grid gap-5 md:grid-cols-3">
                    {doctors.map((doctor) => (
                        <article
                            key={doctor.id}
                            className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100/50"
                        >
                            <div className="flex h-36 items-center justify-center bg-linear-to-br from-blue-50 to-slate-50">
                                {doctor.image ? (
                                    <img
                                        src={doctor.image}
                                        alt={doctor.name}
                                        className="h-28 w-28 rounded-full object-cover ring-4 ring-white"
                                    />
                                ) : (
                                    <span className="flex h-24 w-24 items-center justify-center rounded-full bg-white text-4xl text-[#1769E8] shadow-md">
                                        <FaUserDoctor />
                                    </span>
                                )}
                            </div>

                            <div className="p-5 text-right">
                                <div className="flex items-center justify-between gap-2">
                                    <h3 className="font-extrabold text-slate-800">
                                        {doctor.name}
                                    </h3>

                                    {doctor.rating && (
                                        <span className="flex items-center gap-1 text-sm font-bold text-amber-500">
                                            <FaStar />
                                            {doctor.rating}
                                        </span>
                                    )}
                                </div>

                                <p className="mt-2 text-sm text-slate-500">
                                    {doctor.specialty}
                                </p>

                                {doctor.experience && (
                                    <p className="mt-3 text-xs text-slate-400">
                                        {doctor.experience}
                                    </p>
                                )}

                                <button
                                    onClick={() => onDoctorClick?.(doctor)}
                                    className="mt-5 w-full rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm font-bold text-[#1769E8] transition hover:bg-[#1769E8] hover:text-white"
                                >
                                    مشاهده و دریافت نوبت
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
