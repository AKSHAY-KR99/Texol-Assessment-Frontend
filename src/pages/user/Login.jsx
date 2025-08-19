import React from 'react';
import "./Login.css";
import logo from '../../images/logo.png'; // replace with your logo
import loginImage from '../../images/logo.png'; // replace with your image

const LoginPage = () => {
    return (
        <div className="min-h-screen flex flex-col">
            {/* Top Bar */}
            <header className="bg-blue-600 text-white p-4 text-center font-bold text-xl shadow">
                My App
            </header>

            <div className="flex flex-1 min-h-[calc(100vh-64px)]">
                {/* Left Half */}
                <div
                    className="hidden md:flex md:w-1/2 bg-cover bg-center"
                    style={{ backgroundImage: `url(${loginImage})` }}
                >
                    <div className="bg-black bg-opacity-50 w-full h-full flex items-center justify-center">
                        <div className="text-center text-white px-4">
                            <h2 className="text-4xl font-bold mb-4">Welcome Back!</h2>
                            <p className="text-lg">
                                Login to continue to your account and explore amazing features.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right Half */}
                <div className="flex flex-1 items-center justify-center bg-white p-8">
                    <div className="w-full max-w-md">
                        {/* Logo */}
                        <div className="flex justify-center mb-6">
                            <img src={logo} alt="Logo" className="h-16 w-auto" />
                        </div>

                        {/* Login Form */}
                        <form className="space-y-4 bg-white shadow-lg p-6 rounded-lg">
                            <div>
                                <label htmlFor="email" className="block text-gray-700 mb-1">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    placeholder="Enter your email"
                                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-gray-700 mb-1">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    id="password"
                                    placeholder="Enter your password"
                                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                            >
                                Login
                            </button>
                        </form>

                        {/* Signup Option */}
                        <p className="text-center mt-4 text-gray-600">
                            Don't have an account?{" "}
                            <a href="/signup" className="text-blue-600 hover:underline">
                                Sign Up
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
