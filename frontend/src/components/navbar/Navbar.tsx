import { useState, useEffect, useRef } from "react";
import {
    FaHeartPulse,
    FaUser,
    FaBars,
    FaXmark,
    FaChevronDown,
    FaRightFromBracket,
} from "react-icons/fa6";
import { FaUserCircle } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import useUser from "../../hooks/useUser";
import useLogout from "../../hooks/useLogout";
import { IoMdSettings } from "react-icons/io";

const navItems = [
    { title: "خانه", href: "/" },
    { title: "پزشکان", href: "/doctor" },
    { title: "درباره ما", href: "/about-us" },
    { title: "تماس با ما", href: "/contact-us" },
];

const Navbar = () => {
    const { data } = useUser();
    const { mutateAsync } = useLogout()
    const user = data?.user;
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isDesktopDropdownOpen, setIsDesktopDropdownOpen] = useState(false);
    const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);
    const [activeItem, setActiveItem] = useState(location.pathname.trim());

    const desktopDropdownRef = useRef<HTMLDivElement>(null);
    const mobileDropdownRef = useRef<HTMLDivElement>(null);


    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Node;

            if (desktopDropdownRef.current && !desktopDropdownRef.current.contains(target)) {
                setIsDesktopDropdownOpen(false);
            }

            if (mobileDropdownRef.current && !mobileDropdownRef.current.contains(target)) {
                setIsMobileDropdownOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setIsMobileMenuOpen(false);
                setIsMobileDropdownOpen(false);
            } else {
                setIsDesktopDropdownOpen(false);
            }
        };

        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const handleNavigation = (href: string) => {
        setActiveItem(href);
        setIsMobileMenuOpen(false);
        setIsMobileDropdownOpen(false);
        setIsDesktopDropdownOpen(false);
    };

    const handleLogout = async () => {
        await mutateAsync()
    };


    const UserMenuItems = ({ mobile = false }: { mobile?: boolean }) => {
        const closeMenu = () => {
            setIsDesktopDropdownOpen(false);
            setIsMobileDropdownOpen(false);

            if (mobile) {
                setIsMobileMenuOpen(false);
            }
        };

        return (
            <div className={mobile ? "mt-2 border-t border-slate-100 pt-2" : ""}>
                <Link to="/profile" onClick={closeMenu} className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-blue-50 hover:text-[#1769E8]">
                    <FaUserCircle className="text-lg" />
                    پروفایل من
                </Link>

                {user?.role === "admin" && (
                    <Link to="/admin" onClick={closeMenu} className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-blue-50 hover:text-[#1769E8]">
                        <IoMdSettings className="text-lg" />
                        پنل مدیریت
                    </Link>
                )}

                <div className="my-1 h-px bg-slate-100" />

                <button type="button" onClick={handleLogout} className="flex cursor-pointer w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold text-red-500 transition-colors hover:bg-red-50">
                    <FaRightFromBracket className="text-lg" />
                    خروج از حساب
                </button>
            </div>
        );
    };


    const LoginButton = ({ mobile = false }: { mobile?: boolean }) => (
        <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className={`flex items-center justify-center gap-2 border border-blue-100 bg-white px-5 py-3 text-sm font-bold text-slate-700 shadow-sm transition-all hover:bg-blue-50 hover:text-[#1769E8] ${mobile ? "w-full rounded-xl" : "rounded-full py-2.5"}`}>
            <span>ورود / ثبت‌نام</span>
            <FaUser className="text-[#1769E8]" />
        </Link>
    );


    const DesktopUserMenu = () => (
        <div ref={desktopDropdownRef} className="relative">
            <button type="button" onClick={() => setIsDesktopDropdownOpen(prev => !prev)} aria-expanded={isDesktopDropdownOpen} className="flex cursor-pointer items-center gap-3 rounded-full border border-blue-100 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 transition-colors hover:bg-blue-50">
                <FaUser className="text-[#1769E8]" />
                <span>{user?.firstName} {user?.lastName}</span>
                <FaChevronDown className={`text-xs text-[#1769E8] transition-transform duration-200 ${isDesktopDropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {isDesktopDropdownOpen && (
                <div className="absolute left-0 top-full z-50 mt-2 w-56 rounded-xl border border-slate-100 bg-white p-2 shadow-xl shadow-slate-200/50">
                    <UserMenuItems />
                </div>
            )}
        </div>
    );

    return (
        <header dir="rtl" className="sticky top-0 z-50 w-full bg-white/90 shadow backdrop-blur-xl">
            <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-8">

                <nav className="flex h-19.5 items-center justify-between">

                    {/* Logo */}
                    <a href="#home" className="flex shrink-0 items-center gap-2">
                        <FaHeartPulse className="text-[38px] text-[#1769E8]" />
                        <span className="text-xl font-extrabold text-[#1769E8] sm:text-2xl">نوبت یار</span>
                    </a>

                    {/* Desktop Navigation */}
                    <ul className="hidden h-full items-center gap-6 lg:flex xl:gap-9">
                        {navItems.map((item) => (
                            <li key={item.title} className="h-full">
                                <Link to={item.href} onClick={() => handleNavigation(item.href)} className={`relative flex h-full items-center text-sm font-semibold transition-colors duration-200 xl:text-[15px] ${activeItem === item.href ? "text-[#1769E8]" : "text-slate-700 hover:text-[#1769E8]"}`}>
                                    {item.title}
                                    {activeItem === item.href && <span className="absolute bottom-4 right-0 h-0.75 w-full rounded-t-full bg-[#1769E8]" />}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {/* Desktop Authentication */}
                    <div className="hidden lg:block">
                        {user ? <DesktopUserMenu /> : <LoginButton />}
                    </div>

                    {/* Mobile Menu Button */}
                    <button type="button" onClick={() => { setIsMobileMenuOpen(prev => !prev); setIsMobileDropdownOpen(false); }} aria-label={isMobileMenuOpen ? "بستن منو" : "باز کردن منو"} aria-expanded={isMobileMenuOpen} className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl text-[#1769E8] transition-all hover:bg-blue-100 lg:hidden">
                        {isMobileMenuOpen ? <FaXmark /> : <FaBars />}
                    </button>

                </nav>

                {/* Mobile Navigation */}
                <div className={`grid overflow-hidden transition-all duration-300 ease-in-out lg:hidden ${isMobileMenuOpen ? "grid-rows-[1fr] pb-4 opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <div className="min-h-0 overflow-hidden">
                        <div className="rounded-2xl border border-slate-100 bg-white p-3 shadow-lg shadow-blue-100/40">

                            {/* Mobile Links */}
                            <ul className="flex flex-col gap-1">
                                {navItems.map((item) => (
                                    <li key={item.title}>
                                        <Link to={item.href} onClick={() => handleNavigation(item.href)} className={`block rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${activeItem === item.href ? "bg-blue-50 text-[#1769E8]" : "text-slate-700 hover:bg-blue-50 hover:text-[#1769E8]"}`}>
                                            {item.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>

                            <div className="my-3 h-px bg-slate-100" />

                            {/* Mobile Authentication */}
                            {!user ? (
                                <LoginButton mobile />
                            ) : (
                                <div ref={mobileDropdownRef} className="rounded-xl border border-blue-100 bg-blue-50/70 p-3">

                                    {/* Mobile User Button */}
                                    <button type="button" onClick={() => setIsMobileDropdownOpen(prev => !prev)} aria-expanded={isMobileDropdownOpen} className="flex cursor-pointer w-full items-center justify-between gap-3 rounded-lg px-2 py-2 text-sm font-bold text-slate-700">
                                        <span className="flex min-w-0 items-center gap-2">
                                            <FaUser className="shrink-0 text-lg text-[#1769E8]" />
                                            <span className="truncate">{user.firstName} {user.lastName}</span>
                                        </span>
                                        <FaChevronDown className={`shrink-0 text-xs text-[#1769E8] transition-transform duration-200 ${isMobileDropdownOpen ? "rotate-180" : ""}`} />
                                    </button>

                                    {/* Mobile User Dropdown */}
                                    {isMobileDropdownOpen && <UserMenuItems mobile />}

                                </div>
                            )}

                        </div>
                    </div>
                </div>

            </div>
        </header>
    );
};

export default Navbar;
