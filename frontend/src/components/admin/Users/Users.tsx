import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FiFilter, FiSearch } from "react-icons/fi";
import type { User } from "../../../types/auth";
import UserList from "./UserList";
import UserFormModal from "./UserFormModal";
import UserDeleteModal from "./UserDeleteModal";
import useGetUsers from "./useGetUsers";
import PaginationBtns from "../../../ui/Pagination";

type UserRoleFilter = "all" | "patient" | "doctor" | "admin";

function Users() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [search, setSearch] = useState(searchParams.get("search") || "");
    const [role, setRole] = useState<UserRoleFilter>(
        (searchParams.get("role") as UserRoleFilter) || "all"
    );
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [deleteId, setDeleteId] = useState<string | null>(null);
    const { users, pagination } = useGetUsers();

    const handleEdit = (user: User) => {
        setEditingUser(user);
        setIsModalOpen(true);
    };

    const handleRoleChange = (value: UserRoleFilter) => {
        setRole(value);

        const newParams = new URLSearchParams(searchParams);
        if (value === "all") {
            newParams.delete("role");
        } else {
            newParams.set("role", value);
        }
        newParams.set("page", "1");
        setSearchParams(newParams);
    };

    useEffect(() => {
        const timer = window.setTimeout(() => {
            const newParams = new URLSearchParams(searchParams);

            const currentSearch = newParams.get("search") || "";
            const nextSearch = search.trim();

            if (currentSearch === nextSearch) return;

            if (nextSearch) {
                newParams.set("search", nextSearch);
            } else {
                newParams.delete("search");
            }

            newParams.set("page", "1");

            setSearchParams(newParams);
        }, 2000);

        return () => window.clearTimeout(timer);
    }, [search, searchParams, setSearchParams]);

    return (
        <div dir="rtl" className="space-y-4 sm:space-y-6">

            {/* Page Header */}
            <div>
                <h1 className="text-lg sm:text-2xl font-bold text-gray-800">
                    مدیریت کاربران
                </h1>
            </div>

            {/* Search & Filter */}
            <div className="bg-white border border-gray-200 rounded-2xl p-3 sm:p-4">
                <div className="flex flex-col sm:flex-row gap-3">

                    {/* Search */}
                    <div className="relative flex-1">
                        <FiSearch
                            size={18}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="جستجو بر اساس نام یا شماره موبایل..."
                            className="w-full pr-10 pl-3 py-3 text-sm bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-500 transition"
                        />
                    </div>

                    {/* Role Filter */}
                    <div className="relative sm:w-52">
                        <FiFilter
                            size={17}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                        />

                        <select
                            value={role}
                            onChange={(e) => handleRoleChange(e.target.value as UserRoleFilter)}
                            className="w-full appearance-none pr-10 pl-3 py-3 text-sm bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-500 cursor-pointer transition"
                        >
                            <option value="all">همه کاربران</option>
                            <option value="patient">بیماران</option>
                            <option value="doctor">پزشکان</option>
                            <option value="admin">مدیران</option>
                        </select>
                    </div>

                </div>
            </div>

            {/* User List */}
            <UserList
                users={users}
                search={search}
                onSearch={setSearch}
                onEdit={handleEdit}
                onDelete={setDeleteId}
            />

            {pagination && users.length > 0 && pagination.totalPages > 1 && (
                <PaginationBtns
                    currentPage={pagination.currentPage}
                    lastPage={pagination.totalPages}
                />
            )}

            {/* Add / Edit Modal */}
            <UserFormModal
                isOpen={isModalOpen}
                editingUser={editingUser}
                isLoading={false}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingUser(null);
                }}
            />

            {/* Delete Modal */}
            <UserDeleteModal
                isOpen={deleteId !== null}
                onClose={() => setDeleteId(null)}
                userId={deleteId}
            />

        </div>
    );
}

export default Users;
