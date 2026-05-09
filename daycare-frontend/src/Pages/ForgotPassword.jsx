import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function ForgotPassword() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [newPassword, setNewPassword] = useState("");

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleResetPassword = async (e) => {

        e.preventDefault();

        setMessage("");
        setError("");

        try {

            await axios.post(
                "http://localhost:5000/api/v1/auth/reset-password",
                {
                    email,
                    newPassword
                }
            );

            setMessage("Password updated successfully");

            setTimeout(() => {
                navigate("/login");
            }, 1500);

        } catch (error) {

            setError(
                error.response?.data?.message || "Reset failed"
            );
        }
    };

    return (

        <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 relative">

            {/* BACK */}
            <button
                onClick={() => navigate("/login")}
                className="absolute top-6 left-6 text-blue-600 font-medium hover:underline"
            >
                ← Back to Login
            </button>

            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

                {/* HEADER */}
                <div className="text-center mb-8">

                    <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                        🔒
                    </div>

                    <h1 className="text-3xl font-bold text-slate-800">
                        Reset Password
                    </h1>

                    <p className="text-slate-500 mt-2">
                        Create a new password
                    </p>

                </div>

                {/* SUCCESS */}
                {message && (
                    <div className="mb-4 bg-green-100 text-green-700 px-4 py-3 rounded-xl">
                        {message}
                    </div>
                )}

                {/* ERROR */}
                {error && (
                    <div className="mb-4 bg-red-100 text-red-700 px-4 py-3 rounded-xl">
                        {error}
                    </div>
                )}

                <form
                    onSubmit={handleResetPassword}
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
                            className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500"
                        />

                    </div>

                    <div>

                        <label className="block mb-2 text-sm font-medium text-slate-700">
                            New Password
                        </label>

                        <input
                            type="password"
                            placeholder="Enter new password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500"
                        />

                    </div>

                    <button
                        type="submit"
                        className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold transition"
                    >
                        Reset Password
                    </button>

                </form>

                <div className="mt-6 text-center text-sm text-slate-600">

                    Remembered your password?{" "}

                    <Link
                        to="/login"
                        className="text-blue-600 font-medium hover:underline"
                    >
                        Login
                    </Link>

                </div>

            </div>

        </div>
    );
}

export default ForgotPassword;