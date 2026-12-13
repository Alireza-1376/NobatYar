import { FiLogOut, FiMenu } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

type SideBarType = {
    isSidebarOpen: boolean,
    setIsSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>
}

function Navbar({ isSidebarOpen, setIsSidebarOpen }: SideBarType) {
    const navigate = useNavigate();

    const handleLogout = () => {
        navigate("/")
    };

    return (
        <div>
            {/* Navbar */}
            <nav className="fixed top-0 right-0 left-0 z-30 h-16 bg-white border-b border-gray-200 shadow-sm">
                <div className="h-full px-4 md:px-8 flex items-center justify-between">

                    <div className="flex items-center gap-3">
                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsSidebarOpen(true)}
                            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition"
                            aria-label="باز کردن منو"
                        >
                            <FiMenu size={24} />
                        </button>

                        <h1 className="text-lg md:text-xl font-bold text-gray-800">
                            پنل مدیریت
                        </h1>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="flex cursor-pointer items-center gap-2 bg-red-50 text-red-600 hover:bg-red-100 px-3 md:px-4 py-2 rounded-lg transition text-sm font-medium"
                    >
                        <FiLogOut size={18} />
                        <span>خروج از پنل</span>
                    </button>

                </div>
            </nav>

            {/* Mobile Overlay */}
            {isSidebarOpen && (
                <div
                    onClick={() => setIsSidebarOpen(false)}
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                />
            )}
        </div>
    )
}

export default Navbar