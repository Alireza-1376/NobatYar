import { Route, Routes } from "react-router-dom";
import "./index.css";
import Home from "./ui/Home";
import NotFound from "./ui/NotFound";
import Register from "./components/auth/Register";
import Login from "./components/auth/Login";
import ForgotPassword from "./components/auth/ForgetPassword";
import ResetPassword from "./components/auth/ResetPassword";
import VerifyOTP from "./components/auth/VerifyOtp";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <div className="font-vazir-regular">
      <Toaster />
      <Routes>
        <Route path="/" element={<Home />} />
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