import { useState } from "react";
import { FiPlus } from "react-icons/fi";
import type { Specialty } from "../../../types/specialty";
import SpecialtyList from "./SpecialtyList";
import SpecialtyFormModal from "./SpecialtyFormModal";
import SpecialtyDeleteModal from "./SpecialtyDeleteModal";
import useGetSpecialties from "./useGetSpecialties";



function Specialties() {
    const { specialties } = useGetSpecialties();

    const [search, setSearch] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingSpecialty, setEditingSpecialty] = useState<Specialty | null>(null);
    const [deleteId, setDeleteId] = useState<string | null>(null);


    const handleAdd = () => {
        setIsModalOpen(true);
    };

    const handleEdit = (item: Specialty) => {
        setEditingSpecialty(item);
        setIsModalOpen(true);
    };



    return (
        <div dir="rtl" className="space-y-4 sm:space-y-6">

            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
                <div>
                    <h1 className="text-lg sm:text-2xl font-bold text-gray-800">
                        مدیریت تخصص‌ها
                    </h1>
                </div>

                <button
                    onClick={handleAdd}
                    className="flex cursor-pointer items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl transition shadow-sm text-xs sm:text-sm"
                >
                    <FiPlus size={18} />
                    افزودن تخصص جدید
                </button>
            </div>

            {/* Specialty List */}
            <SpecialtyList
                specialties={specialties}
                search={search}
                onSearch={setSearch}
                onEdit={handleEdit}
                onDelete={setDeleteId}
            />


            {/* Add / Edit Modal */}
            <SpecialtyFormModal
                isOpen={isModalOpen}
                editingSpecialty={editingSpecialty}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingSpecialty(null);
                }}
            />

            {/* Delete Modal */}
            <SpecialtyDeleteModal
                isOpen={deleteId !== null}
                onClose={() => setDeleteId(null)}
                specialtyId={deleteId}
            />

        </div>
    );
}

export default Specialties;
