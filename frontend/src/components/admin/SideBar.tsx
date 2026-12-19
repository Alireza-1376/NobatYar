import { FiHome, FiUserCheck, FiX } from "react-icons/fi";
import { Link, useLocation } from "react-router-dom";
import { FiActivity } from "react-icons/fi";
import { LuUsers } from "react-icons/lu";
import { TfiCommentAlt } from "react-icons/tfi";

type SideBarType = {
    isSidebarOpen: boolean,
    setIsSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>
}

function SideBar({ isSidebarOpen, setIsSidebarOpen }: SideBarType) {
    const location = useLocation();

    const menuItems = [
        { title: "داشبورد", icon: <FiHome />, href: "dashboard" },
        { title: "تخصص ها", icon: <FiActivity />, href: "specialities" },
        { title: "پزشکان", icon: <FiUserCheck />, href: "doctors" },
        { title: "کاربران", icon: <LuUsers />, href: "users" },
        { title: "نظرات", icon: <TfiCommentAlt />, href: "comments" }
    ];

    return (
        <div>

            <aside className={`fixed top-0 right-0 z-50 h-screen w-72 bg-white border-l border-gray-200 transition-transform duration-300 ease-in-out lg:translate-x-0 ${isSidebarOpen ? "translate-x-0" : "translate-x-full"} `}>
                {/* Sidebar Header */}
                <div className="h-16 px-5 flex items-center justify-between border-b border-gray-100">
                    <span className="text-lg font-bold text-gray-800">
                        مدیریت
                    </span>

                    <button
                        onClick={() => setIsSidebarOpen(false)}
                        className="lg:hidden cursor-pointer p-2 rounded-lg hover:bg-gray-100"
                        aria-label="بستن منو"
                    >
                        <FiX size={22} />
                    </button>
                </div>


                <div className="p-4">
                    <p className="text-xs text-gray-400 font-semibold mb-4 px-3">
                        منوی اصلی
                    </p>

                    <ul className="space-y-2">
                        {menuItems.map((item, index) => (
                            <li key={index}>
                                <Link
                                    to={item.href}
                                    onClick={() => setIsSidebarOpen(false)}
                                    className={`${location.pathname.includes(item.href) ? "text-blue-600 bg-blue-50" : "text-gray-600"} flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition`}
                                >
                                    <span className="text-xl">{item.icon}</span>
                                    <span className="text-sm font-medium">
                                        {item.title}
                                    </span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </aside>
        </div>
    )
}

export default SideBar;