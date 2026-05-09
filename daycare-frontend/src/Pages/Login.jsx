import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [otp, setOtp] = useState("");
    const [useOtp, setUseOtp] = useState(false);

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [timer, setTimer] = useState(0);
    const [otpSent, setOtpSent] = useState(false);

    const navigate = useNavigate();

    const roleRoutes = {
        parent: "/parent",
        daycare_admin: "/admin",
        super_admin: "/superadmin",
        staff: "/staff"
    };

    const navigateByRole = (role) => {
        if (roleRoutes[role]) {
            navigate(roleRoutes[role]);
        } else {
            setError("Unknown role");
        }
    };

    // logic for password login  --
    const handleLogin = async (e) => {

        e.preventDefault();
        setError("");
        setMessage("");

        try {

            const res = await axios.post(
                "http://localhost:5000/api/v1/auth/login",
                {
                    email,
                    password
                }
            );

            localStorage.setItem("token", res.data.token);
            localStorage.setItem("user", JSON.stringify(res.data.user));

            setMessage("Login successful");
            navigateByRole(res.data.user.role);

        } catch (error) {
            setError(error.response?.data?.message || "Login failed");
        }
    };

    // send otp -->
    const handleSendOtp = async () => {

        setError("");
        setMessage("");

        try {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; //  <--- email regex consitions 

            if (!emailRegex.test(email)) {
                setError("Enter valid email");
                return;
            }

            await axios.post("http://localhost:5000/api/v1/auth/send-otp", { email });

            setMessage("OTP sent successfully. Check backend terminal.");
            setTimer(30); // the timer for resend-otp

            const interval = setInterval(() => {

                setTimer((prev) => {
                    if (prev <= 1) {
                        clearInterval(interval);
                        return 0;
                    }
                    return prev - 1;
                });

            }, 1000);

            setOtpSent(true);
        } catch (error) {
            setError(error.response?.data?.message || "Failed to send OTP");
        }
    };

    // VERIFY OTP
    const handleVerifyOtp = async () => {

        setError("");
        setMessage("");

        try {
            const res = await axios.post("http://localhost:5000/api/v1/auth/verify-otp", { email, otp });

            localStorage.setItem("token", res.data.token);
            localStorage.setItem("user", JSON.stringify(res.data.user));

            setMessage("OTP verified successfully"); //✅verification message [show it to user]
            navigateByRole(res.data.user.role);

        } catch (error) {

            setError(error.response?.data?.message || "Invalid OTP");
        }
    };

    return (

        <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 relative">

            {/* BACK BUTTON */}
            <button
                onClick={() => navigate("/")}
                className="absolute top-6 left-6 text-blue-600 font-medium hover:text-red-600 cursor-pointer"
            >
                ← Back to Home
            </button>

            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

                {/* Logo of the institution = */}
                <div className="text-center mb-8">

                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                        Login
                    </div>

                    <h1 className="text-3xl font-bold text-slate-800">
                        Daycare Discovery
                    </h1>

                    <p className="text-slate-500 mt-2">
                        Login to continue
                    </p>

                </div>

                {/* STATUS MESSAGES - */}
                {message && (
                    <div className="mb-4 bg-green-100 text-green-700 px-4 py-3 rounded-xl">
                        {message}
                    </div>
                )}

                {error && (
                    <div className="mb-4 bg-red-100 text-red-700 px-4 py-3 rounded-xl">
                        {error}
                    </div>
                )}

                {/* toggle for otp/password */}
                <div className="flex bg-slate-100 rounded-xl p-1 mb-6">

                    <button onClick={() => setUseOtp(false)} className={`flex-1 py-2 rounded-lg font-medium transition ${!useOtp ? "bg-blue-600 text-white" : "text-slate-600"}`}>
                        Password
                    </button>

                    <button onClick={() => setUseOtp(true)} className={`flex-1 py-2 rounded-lg font-medium transition ${useOtp ? "bg-blue-600 text-white" : "text-slate-600"
                        }`}
                    >
                        OTP Login
                    </button>

                </div>

                {/* when password login is clicked = */}
                {!useOtp ? (

                    <form
                        onSubmit={handleLogin}
                        className="space-y-5"
                    >

                        <div>

                            <label className="block mb-2 text-sm font-medium text-slate-700">
                                Email
                            </label>

                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />

                        </div>

                        <div>

                            <label className="block mb-2 text-sm font-medium text-slate-700">
                                Password
                            </label>

                            <input
                                type="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />

                        </div>

                        {/* Forgot password and regenerate the password section - */}
                        <div className="text-right">

                            <Link
                                to="/forgot-password"
                                className="text-blue-600 text-sm hover:underline"
                            >
                                Forgot Password?
                            </Link>

                        </div>

                        <button
                            type="submit"
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition cursor-pointer"
                        >
                            Login
                        </button>

                    </form>

                ) : (

                    <div className="space-y-5">

                        <div>

                            <label className="block mb-2 text-sm font-medium text-slate-700">
                                Email
                            </label>

                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />

                        </div>

                        <button
                            onClick={handleSendOtp}
                            className="w-full bg-blue-500 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition cursor-pointer"
                        >
                            Send OTP
                        </button>

                        {otpSent && (

                            <button
                                type="button"
                                onClick={handleSendOtp}
                                disabled={timer > 0}
                                className={`w-full mt-3 py-3 rounded-2xl font-semibold transition ${timer > 0
                                    ? "bg-slate-200 text-slate-500 cursor-not-allowed"
                                    : "border border-slate-300 text-slate-700 hover:bg-slate-100 cursor-pointer"
                                    }`}
                            >
                                {timer > 0
                                    ? `Resend OTP in ${timer}s`
                                    : "Resend OTP"}
                            </button>

                        )}

                        <div>

                            <label className="block mb-2 text-sm font-medium text-slate-700">
                                Enter OTP
                            </label>

                            <input
                                type="text"
                                placeholder="6 digit OTP"
                                maxLength={6}
                                value={otp}
                                onChange={(e) => {
                                    const value = e.target.value.replace(/\D/g, "");
                                    setOtp(value);
                                }}
                                className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />

                        </div>

                        <button
                            onClick={handleVerifyOtp}
                            disabled={otp.length !== 6}
                            className={`w-full py-3 rounded-2xl font-semibold transition ${otp.length !== 6
                                ? "bg-slate-300 text-slate-500 cursor-not-allowed"
                                : "bg-blue-600 hover:bg-blue-700 text-white"
                                }`}
                        >
                            Verify OTP
                        </button>

                    </div>
                )}

                {/* REGISTER LINK */}
                <div className="mt-6 text-center text-sm text-slate-600">

                    Don’t have an account?{" "}

                    <Link
                        to="/register"
                        className="text-blue-600 font-medium hover:underline"
                    >
                        Register
                    </Link>

                </div>

            </div>

        </div>
    );
}

export default Login;