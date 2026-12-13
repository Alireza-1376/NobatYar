import { FiX, FiCheck } from "react-icons/fi";
import type { Specialty } from "../../../types/specialty";
import { Form, Formik } from "formik";
import * as Yup from 'yup';
import Input from "../../../ui/Input";
import useAddSpecialty from "./useAddSpecialty";
import Loading from "../../../ui/Loading";
import useEditSpecialty from "./useEditSpecialty";

interface Props {
    isOpen: boolean;
    editingSpecialty: Specialty | null;
    onClose: () => void;
}

function SpecialtyFormModal({ isOpen, editingSpecialty, onClose }: Props) {

    const { isAdd, add } = useAddSpecialty();
    const { isEdit, edit } = useEditSpecialty();

    const initialValues = {
        _id: editingSpecialty?._id || "",
        name: editingSpecialty?.name || "",
        description: editingSpecialty?.description || ""
    }

    const validationSchema = Yup.object({
        name: Yup.string().trim().required("نام تخصص الزامی است").min(2, "نام تخصص باید بین ۲ تا ۱۰۰ کاراکتر باشد").max(100, "نام تخصص باید بین ۲ تا ۱۰۰ کاراکتر باشد"),
        description: Yup.string().optional().trim().max(500, "توضیحات نمی‌تواند بیشتر از ۵۰۰ کاراکتر باشد")
    })

    const onSubmit = async (values: Specialty) => {
        const data = { data: values, id: values._id }
        if (editingSpecialty) {
            await edit(data)
            onClose()
        } else {
            await add(values)
            onClose()
        }
    }

    if (!isOpen) return null;

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={onSubmit}
            enableReinitialize
        >
            <div className="fixed inset-0 z-60 bg-black/50 flex items-center justify-center p-3 sm:p-4" onClick={onClose}>
                <div onClick={(e) => e.stopPropagation()} className="bg-white w-full max-w-lg rounded-2xl shadow-xl overflow-hidden">
                    <div className="flex items-center justify-between p-4 sm:p-5 border-b border-gray-100">
                        <h2 className="text-sm sm:text-base font-bold text-gray-800">
                            {editingSpecialty ? "ویرایش تخصص" : "افزودن تخصص جدید"}
                        </h2>

                        <button
                            onClick={onClose}
                            className="p-2 cursor-pointer rounded-lg hover:bg-gray-100 text-gray-500"
                            aria-label="بستن"
                        >
                            <FiX size={20} />
                        </button>
                    </div>

                    <Form className="p-4 sm:p-5 space-y-4 sm:space-y-5">
                        <Input
                            label=" نام تخصص"
                            name="name"
                            type="text"
                            placeholder="مثلاً قلب و عروق"
                        />
                        <Input
                            label="توضیحات"
                            name="description"
                            type="text"
                            as="textarea"
                            placeholder="توضیحات مربوط به تخصص..."
                        />


                        <div className="flex flex-col-reverse sm:flex-row gap-2 sm:gap-3 pt-1">
                            <button
                                type="button"
                                onClick={onClose}
                                className="flex-1 cursor-pointer py-2.5 sm:py-3 text-xs sm:text-sm rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50"
                            >
                                انصراف
                            </button>

                            <button
                                type="submit"
                                className="flex-1 cursor-pointer flex items-center justify-center gap-2 py-2.5 sm:py-3 text-xs sm:text-sm rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition"
                            >
                                {isAdd || isEdit ?
                                    <div className="flex items-center justify-center"><Loading size="20" /></div>
                                    :
                                    <div className="flex items-center justify-center">
                                        <FiCheck size={17} />
                                        {editingSpecialty ? "ذخیره تغییرات" : "ثبت تخصص"}
                                    </div>
                                }


                            </button>
                        </div>
                    </Form>
                </div>
            </div>
        </Formik>
    );
}

export default SpecialtyFormModal;
