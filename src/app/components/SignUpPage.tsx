'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaGoogle, FaFacebook, FaEye, FaEyeSlash } from 'react-icons/fa';

const SignUpPage = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        username: '',
        password: '',
    });
    const [showPassword, setShowPassword] = useState(false);
    const [agreeToTerms, setAgreeToTerms] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!agreeToTerms) {
            alert('Please agree to the terms of use and privacy policy');
            return;
        }

        setIsLoading(true);

        try {
            // Add your signup API call here
            console.log('Form submitted:', formData);

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Redirect to login or dashboard after successful signup
            // router.push('/login');
        } catch (error) {
            console.error('Signup error:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleGoogleSignUp = () => {
        // Implement Google OAuth signup
        console.log('Google signup clicked');
    };

    const handleFacebookSignUp = () => {
        // Implement Facebook OAuth signup
        console.log('Facebook signup clicked');
    };

    return (
        <div className="min-h-screen bg-[#EBF2F3] flex items-center justify-center px-4 py-8">
            {/* Main Card */}
            <div className="w-full max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8 md:p-10">

                <div className='max-w-md mx-auto'>
                    {/* Title */}
                    <h1 className="text-2xl font-bold text-black text-center mb-6" style={{ fontFamily: "var(--font-ibm)" }}>
                        Sign Up
                    </h1>

                    {/* Social Sign Up Buttons */}
                    <div className="flex gap-4 mb-6" style={{ fontFamily: "var(--font-poppins)" }}

                    >
                        <button
                            type="button"
                            onClick={handleGoogleSignUp}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#F7F7F8] hover:bg-[#CECECE] rounded-lg hover:bg-gray-50 transition-colors"
                        >
                            <FaGoogle className="w-5 h-5 text-[#4285F4]" />
                            <span className="text-sm font-medium text-gray-700">Google</span>
                        </button>

                        <button
                            type="button"
                            onClick={handleFacebookSignUp}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#F7F7F8] hover:bg-[#CECECE] rounded-lg hover:bg-gray-50 transition-colors"
                        >
                            <FaFacebook className="w-5 h-5 text-[#1877F2]" />
                            <span className="text-sm font-medium text-gray-700">Facebook</span>
                        </button>
                    </div>

                    {/* Divider */}
                    <div className="flex items-center gap-4 mb-6">
                        <div className="flex-1 h-px bg-gray-300"></div>
                        <span className="text-sm text-gray-500">Or</span>
                        <div className="flex-1 h-px bg-gray-300"></div>
                    </div>

                    {/* Sign Up Form */}
                    <form onSubmit={handleSubmit} className="space-y-5" style={{ fontFamily: "var(--font-poppins)" }}

                    >
                        {/* Full Name */}
                        <div>
                            <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1.5">
                                Full Name
                            </label>
                            <input
                                type="text"
                                id="fullName"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                placeholder="jiangyu"
                                required
                                className="w-full px-4 py-2.5 bg-[#F7F7F8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1CB3C2] focus:border-transparent text-sm placeholder:text-gray-400"
                            />
                        </div>

                        {/* Email Address */}
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                                Email Address
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="example@gmail.com"
                                required
                                className="w-full px-4 py-2.5 bg-[#F7F7F8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1CB3C2] focus:border-transparent text-sm placeholder:text-gray-400"
                            />
                        </div>

                        {/* Username */}
                        <div>
                            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1.5">
                                Username
                            </label>
                            <input
                                type="text"
                                id="username"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                placeholder="johnkevine4362"
                                required
                                className="w-full px-4 py-2.5 bg-[#F7F7F8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1CB3C2] focus:border-transparent text-sm placeholder:text-gray-400"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1.5">
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    id="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                    required
                                    className="w-full px-4 py-2.5 pr-10 bg-[#F7F7F8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1CB3C2] focus:border-transparent text-sm placeholder:text-gray-400"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    {showPassword ? (
                                        <FaEyeSlash className="w-5 h-5" />
                                    ) : (
                                        <FaEye className="w-5 h-5" />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Terms Checkbox */}
                        <div className="flex items-start gap-2">
                            <input
                                type="checkbox"
                                id="agreeToTerms"
                                checked={agreeToTerms}
                                onChange={(e) => setAgreeToTerms(e.target.checked)}
                                className="mt-1 w-4 h-4 text-[#1CB3C2] border-gray-300 rounded focus:ring-[#1CB3C2]"
                            />
                            <label htmlFor="agreeToTerms" className="text-sm text-gray-600">
                                By creating an account you agree to the{' '}
                                <Link href="/terms-of-use" className="text-[#03A4C7] hover:underline">
                                    terms of use
                                </Link>{' '}
                                and our{' '}
                                <Link href="/privacy-policy" className="text-[#03A4C7] hover:underline">
                                    privacy policy
                                </Link>.
                            </label>
                        </div>

                        {/* Submit Button */}
                        <div className="max-w-xs mx-auto items-center">
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full py-3 bg-[#03A4C7] text-white font-semibold rounded-lg hover:bg-[#03A4C7] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isLoading ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
                                            <circle
                                                className="opacity-25"
                                                cx="12"
                                                cy="12"
                                                r="10"
                                                stroke="currentColor"
                                                strokeWidth="4"
                                                fill="none"
                                            />
                                            <path
                                                className="opacity-75"
                                                fill="currentColor"
                                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                            />
                                        </svg>
                                        Creating account...
                                    </span>
                                ) : (
                                    'Create account'
                                )}
                            </button>
                        </div>
                    </form>

                    {/* Login Link */}
                    <p className="text-center text-sm text-gray-600 mt-6">
                        Already have an account?{' '}
                        <Link href="/Login" className="text-[#03A4C7] font-medium hover:underline">
                            Log in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SignUpPage;