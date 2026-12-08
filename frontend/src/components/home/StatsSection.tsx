type Stat = {
    value: string;
    label: string;
};

type Props = {
    items?: Stat[];
};

const defaults: Stat[] = [
    { value: "+۱۰۰", label: "پزشک و متخصص" },
    { value: "+۲۰", label: "حوزه تخصصی" },
    { value: "۲۴/۷", label: "دسترسی آنلاین" },
    { value: "ساده", label: "فرآیند نوبت‌گیری" },
];

export default function StatsSection({ items = defaults }: Props) {
    return (
        <section dir="rtl" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-3 rounded-2xl border border-blue-100 bg-white p-4 shadow-lg shadow-blue-100/40 sm:grid-cols-4 sm:p-6">
                {items.map((item) => (
                    <div key={item.label} className="px-2 py-4 text-center">
                        <p className="text-2xl font-black text-[#1769E8] sm:text-3xl">
                            {item.value}
                        </p>

                        <p className="mt-2 text-sm font-semibold text-slate-600">
                            {item.label}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
