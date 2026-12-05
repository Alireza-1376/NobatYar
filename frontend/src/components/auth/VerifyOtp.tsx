import { useState, useEffect } from "react";
import OtpInput from "react-otp-input";
import { Link, useLocation, useNavigate } from "react-router-dom";

function VerifyOTP() {
    const location = useLocation();
    console.log(location)
    const navigate = useNavigate();
    const [otp, setOtp] = useState("");
    const [timer, setTimer] = useState(120);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Countdown Timer
    useEffect(() => {
        if (timer <= 0) return;

        const interval = setInterval(() => {
            setTimer((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(interval);
    }, [timer]);

    // Format Timer
    const formatTime = (seconds: number) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;

        return `${String(minutes).padStart(2, "0")}:${String(
            remainingSeconds
        ).padStart(2, "0")}`;
    };


    // Resend OTP
    const handleResend = async () => {
        try {
            setError("");
            setSuccess("");

            // اتصال به API ارسال مجدد کد در این قسمت

            setOtp("");
            setTimer(120);
            setSuccess("کد تأیید جدید برای شما ارسال شد");

        } catch (err) {
            setError("ارسال مجدد کد با مشکل مواجه شد");
        }
    };

    return (
        <div dir="rtl" className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 via-slate-50 to-sky-100 px-4 py-10">
            <div className="w-full max-w-md rounded-3xl border border-white bg-white/90 p-6 shadow-2xl shadow-blue-900/10 backdrop-blur-sm sm:p-9">

                {/* Header */}
                <div className="mb-8 text-center">
                    <h1 className="text-2xl font-extrabold text-slate-800">
                        تأیید کد ایمیل
                    </h1>
                    <p className="mt-3 text-sm leading-7 text-slate-500">
                        کد ۶ رقمی ارسال شده به ایمیل خود را وارد کنید.
                    </p>
                    <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-blue-600" />
                </div>

                {/* OTP Form */}
                <form className="space-y-7">
                    <div dir="ltr" className="flex justify-center">
                        <OtpInput
                            value={otp}
                            onChange={(value) => {
                                setOtp(value);
                                setError("");
                            }}
                            numInputs={6}
                            shouldAutoFocus
                            inputType="tel"
                            inputStyle={{
                                width: "100%",
                                height: "58px",
                                borderRadius: "12px",
                                border: "1px solid #cbd5e1",
                                backgroundColor: "#f8fafc",
                                fontSize: "22px",
                                fontWeight: "700",
                                color: "#1e293b",
                                outline: "none",
                                transition: "all 0.2s",
                            }}
                            renderInput={(props) => (
                                <input
                                    {...props}
                                    className="focus:border-blue-500! focus:bg-white! focus:ring-4! focus:ring-blue-100!"
                                />
                            )}
                            containerStyle={{
                                display: "flex",
                                direction: "ltr",
                                justifyContent: "center",
                                gap: "8px",
                                width: "100%",
                            }}
                        />
                    </div>

                    {/* Timer */}
                    <div className="text-center">

                        {timer > 0 ? (
                            <p className="text-sm text-slate-500">
                                زمان باقی‌مانده برای اعتبار کد:
                                <span className="mr-2 font-bold text-blue-600" dir="ltr">
                                    {formatTime(timer)}
                                </span>
                            </p>
                        ) : (
                            <p className="text-sm font-medium text-red-500">
                                اعتبار کد تأیید به پایان رسیده است
                            </p>
                        )}

                    </div>


                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading || otp.length !== 6 || timer === 0}
                        className="w-full rounded-xl bg-linear-to-l from-blue-500 to-blue-400 py-3.5 font-bold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-800 hover:to-blue-600 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
                    >
                        {loading ? "در حال بررسی..." : "تأیید کد"}
                    </button>

                </form>

                {/* Resend OTP */}
                <div className="mt-7 text-center">

                    <p className="text-sm text-slate-500">
                        کد را دریافت نکرده‌اید؟
                    </p>

                    <button
                        type="button"
                        onClick={handleResend}
                        disabled={timer > 0}
                        className="mt-2 text-sm font-bold text-blue-600 transition-colors hover:text-blue-800 disabled:cursor-not-allowed disabled:text-slate-400"
                    >
                        ارسال مجدد کد تأیید
                    </button>

                </div>

                {/* Back to Login */}
                <p className="mt-7 flex justify-center gap-1 text-center text-sm text-slate-500">
                    <p>بازگشت به</p>
                    <Link
                        to="/login"
                        className="mr-1 font-bold text-blue-600 transition-colors hover:text-blue-800"
                    >
                        ورود به حساب
                    </Link>
                </p>

            </div>
        </div>
    );
}

export default VerifyOTP;
