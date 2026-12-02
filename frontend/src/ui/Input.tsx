type InputType = {
    name: string,
    placeholder: string
    label: string
}

function Input({ name, placeholder, label }: InputType) {

    const inputClass = "w-full rounded-xl border border-blue-100 bg-blue-50/50 px-4 py-3 text-sm text-slate-700 placeholder:text-slate-400 outline-none transition-all duration-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100";

    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
                {label}
            </label>
            <input
                type={name}
                placeholder={placeholder}
                className={inputClass}
            />
        </div>
    )
}

export default Input;