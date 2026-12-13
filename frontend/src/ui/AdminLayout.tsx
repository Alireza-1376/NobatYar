import { useState } from "react";
import Navbar from "../components/admin/Navbar";
import SideBar from "../components/admin/SideBar";
import { Outlet } from "react-router-dom";

function AdminLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div dir="rtl" className="min-h-screen bg-gray-100">
            <Navbar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
            <SideBar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
            {/* Main Content */}
            <main className="pt-16 lg:pr-72 min-h-screen">
                <div className="p-4 md:p-8">
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 md:p-8 min-h-[calc(100vh-120px)]">
                        <Outlet/>
                    </div>
                </div>
            </main>

        </div>
    );
}

export default AdminLayout;
