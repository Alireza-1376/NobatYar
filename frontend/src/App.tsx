import { Navigate, Route, Routes } from "react-router-dom";
import "./index.css";
import Home from "./ui/Home";
import NotFound from "./ui/NotFound";
import Register from "./components/auth/Register";
import Login from "./components/auth/Login";
import ForgotPassword from "./components/auth/ForgetPassword";
import ResetPassword from "./components/auth/ResetPassword";
import VerifyOTP from "./components/auth/VerifyOtp";
import { Toaster } from "react-hot-toast";
import DoctorsPage from "./components/doctors/DoctorsPage";
import HomePage from "./components/home/HomePage";
import AboutPage from "./components/about/AboutPage";
import ContactPage from "./components/contact/ContactPage";
import AdminLayout from "./ui/AdminLayout";
import Dashboard from "./components/admin/Dashboard/Dashboard";
import Specialties from "./components/admin/Specialties/Specialties";
import Users from "./components/admin/Users/Users";
import Doctors from "./components/admin/Doctors/Doctors";
import Comments from "./components/admin/Comments/Comments";

function App() {
  return (
    <div className="font-vazir-regular">
      <Toaster />
      <Routes>
        <Route path="/" element={<Home />}>
          <Route index element={<HomePage />} />
          <Route path="doctor" element={<DoctorsPage />} />
          <Route path="about-us" element={<AboutPage />} />
          <Route path="contact-us" element={<ContactPage />} />
        </Route>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="specialities" element={<Specialties />} />
          <Route path="users" element={<Users />} />
          <Route path="doctors" element={<Doctors />} />
          <Route path="comments" element={<Comments />} />
        </Route>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />
        <Route path="/forget-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}

export default App;