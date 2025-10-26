"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignupPage() {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [profilePic, setProfilePic] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const router = useRouter();

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setProfilePic(URL.createObjectURL(file));
        }
    };

    const handleClose = () => {
        if (typeof window !== "undefined" && window.history.length > 1) {
            router.back();
        } else {
            router.push("/");
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        console.log("Signup details:", { fullName, email, password, profilePic });

        setShowModal(true);
    };

    return (
        <section className="min-h-screen flex justify-center items-center bg-gradient-to-r from-[#131848] to-[#1f285f]">
            <div className="relative bg-white p-8 rounded-2xl shadow-2xl w-96">
                <button
                    type="button"
                    onClick={handleClose}
                    aria-label="Close"
                    className="absolute top-3 right-3 inline-flex items-center justify-center p-2 rounded-full hover:bg-gray-100 focus:outline-none"
                >
                    ✖
                </button>
                <div className="flex justify-center mb-6">
                    <div className="relative">
                        <div className="w-24 h-24 rounded-full border-2 border-[#AC8F4D] bg-gray-200 overflow-hidden">
                            <img
                                src={profilePic || "/default-avatar.png"} 
                                alt="Profile"
                                className="w-full h-full object-cover p-1 rounded-full"
                            />
                        </div>
                        <label
                            htmlFor="profile-upload"
                            className="absolute bottom-0 right-0 bg-[#AC8F4D] p-2 rounded-full cursor-pointer hover:bg-[#917b3f] transition"
                        >
                            📷
                            <input
                                id="profile-upload"
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                                className="hidden"
                            />
                        </label>
                    </div>
                </div>



                <h2 className="text-2xl font-bold mb-6 text-center text-[#131848]">
                    Create Account
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="text"
                        placeholder="Full Name"
                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-[#AC8F4D] outline-none"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-[#AC8F4D] outline-none"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Password"
                            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-[#AC8F4D] outline-none"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
                        >
                            {showPassword ? (
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                    />
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                                    />
                                </svg>
                            ) : (
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7a9.956 9.956 0 012.042-3.362M9.88 9.88a3 3 0 104.24 4.24"
                                    />
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M3 3l18 18"
                                    />
                                </svg>
                            )}
                        </button>
                    </div>
                    <div className="relative">
                        <input
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="Confirm Password"
                            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-[#AC8F4D] outline-none"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
                        >
                            {showConfirmPassword ? (
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                    />
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                                    />
                                </svg>
                            ) : (
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7a9.956 9.956 0 012.042-3.362M9.88 9.88a3 3 0 104.24 4.24"
                                    />
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M3 3l18 18"
                                    />
                                </svg>
                            )}
                        </button>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-[#AC8F4D] text-white py-2 rounded-lg hover:bg-[#917b3f] transition"
                    >
                        Sign Up
                    </button>
                </form>
                <p className="text-center text-sm mt-4 text-gray-600">
                    Already have an account?{" "}
                    <Link href="/login" className="text-[#131848] font-semibold hover:underline">
                        Login
                    </Link>
                </p>
            </div>
            {showModal && (
                <div className="fixed inset-0 flex justify-center items-center bg-[#131848] bg-opacity-50 z-50">
                    <div className="bg-white p-6 rounded-2xl shadow-xl w-80 text-center">
                        <h2 className="text-xl font-bold mb-4"> Signup Successful!</h2>
                        <p className="text-gray-600 mb-4">Welcome, {fullName}!</p>
                        <button
                            onClick={() => setShowModal(false)}
                            className="bg-[#AC8F4D] text-white px-4 py-2 rounded-lg hover:bg-[#917b3f] transition"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
}
