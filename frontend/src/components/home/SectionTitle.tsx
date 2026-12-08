import type { ReactNode } from "react";

type Props = {
    eyebrow?: string;
    title: string;
    description?: string;
    action?: ReactNode;
    centered?: boolean;
};

export default function SectionTitle({
    eyebrow,
    title,
    description,
    action,
    centered = true,
}: Props) {
    return (
        <div className={`mb-10 flex flex-col gap-3 ${centered ? "items-center text-center" : "items-start text-right"
            }`}>
            {eyebrow && (
                <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-[#1769E8]">
                    {eyebrow}
                </span>
            )}

            <h2 className="text-2xl font-extrabold leading-relaxed text-slate-800 sm:text-3xl">
                {title}
            </h2>

            {description && (
                <p className="max-w-2xl text-sm leading-8 text-slate-500 sm:text-base">
                    {description}
                </p>
            )}

            {action}
        </div>
    );
}
