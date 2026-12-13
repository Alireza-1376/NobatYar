import { ErrorMessage, Field } from "formik";

type InputType = {
    type: string,
    name: string,
    placeholder: string,
    label: string,
    as?: string
}

function Input({ type, name, placeholder, label, as }: InputType) {

    const inputClass = "w-full rounded-xl border border-blue-100 bg-blue-50/50 px-4 py-3 text-sm text-slate-700 placeholder:text-slate-400 outline-none transition-all duration-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100";

    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
                {label}
            </label>
            <Field
                as={as}
                name={name}
                type={type}
                placeholder={placeholder}
                className={inputClass}
            />
            <ErrorMessage name={name}>
                {error => {
                    return <p className="text-sm text-red-500">{error}</p>
                }}
            </ErrorMessage>
        </div>
    )
}

export default Input;