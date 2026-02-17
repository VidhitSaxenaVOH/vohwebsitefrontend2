'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FaGoogle, FaFacebook, FaEye, FaEyeSlash } from 'react-icons/fa';
import { authApi } from '@/services/api/auth.api';
import { signInWithGoogle } from '@/lib/firebase';

const SignUpPage = () => {
    const router = useRouter();
    
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
    });
    const [showPassword, setShowPassword] = useState(false);
    const [agreeToTerms, setAgreeToTerms] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error when user starts typing
        if (error) setError(null);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Clear previous errors
        setError(null);

        // Validation
        if (!agreeToTerms) {
            setError('Please agree to the terms of use and privacy policy');
            return;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        setIsLoading(true);

        try {
            // Call signup API
            const response = await authApi.signup({
                name: formData.fullName,
                email: formData.email,
                password: formData.password,
            });

            console.log('✅ Signup successful:', response);

            // Show success message
            alert('Account created successfully! Redirecting to home...');

            // Redirect to home page or dashboard
            router.push('/');

        } catch (err: any) {
            console.error('❌ Signup error:', err);
            setError(err.message || 'Failed to create account. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleGoogleSignUp = async () => {
        setError(null);
        setIsLoading(true);

        try {
            // Step 1: Firebase Google popup
            const { idToken, user } = await signInWithGoogle();

            // Step 2: Send token to backend
            const response = await authApi.googleAuth({
                id_token: idToken,
                name: user.name,
                email: user.email,
                photo: user.photo,
            });

            console.log('✅ Google signup successful:', response);
            router.push('/');
        } catch (err: unknown) {
            console.error('❌ Google signup error:', err);
            const firebaseErr = err as { code?: string; message?: string };
            if (firebaseErr.code === 'auth/popup-closed-by-user') {
                setError('Sign-in popup was closed. Please try again.');
            } else {
                setError(firebaseErr.message || 'Google sign-in failed. Please try again.');
            }
        } finally {
            setIsLoading(false);
        }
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
                    <div className="flex gap-4 mb-6" style={{ fontFamily: "var(--font-poppins)" }}>
                        <button
                            type="button"
                            onClick={handleGoogleSignUp}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#F7F7F8] hover:bg-[#CECECE] rounded-lg transition-colors"
                        >
                            <FaGoogle className="w-5 h-5 text-[#4285F4]" />
                            <span className="text-sm font-medium text-gray-700">Google</span>
                        </button>

                        
                    </div>

                    {/* Divider */}
                    <div className="flex items-center gap-4 mb-6">
                        <div className="flex-1 h-px bg-gray-300"></div>
                        <span className="text-sm text-gray-500">Or</span>
                        <div className="flex-1 h-px bg-gray-300"></div>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                            <div className="flex items-start gap-2">
                                <svg className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                </svg>
                                <p className="text-sm text-red-700 font-medium">{error}</p>
                            </div>
                        </div>
                    )}

                    {/* Sign Up Form */}
                    <form onSubmit={handleSubmit} className="space-y-5" style={{ fontFamily: "var(--font-poppins)" }}>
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
                                placeholder="John Doe"
                                required
                                disabled={isLoading}
                                className="w-full px-4 py-2.5 bg-[#F7F7F8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1CB3C2] focus:border-transparent text-sm placeholder:text-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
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
                                disabled={isLoading}
                                className="w-full px-4 py-2.5 bg-[#F7F7F8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1CB3C2] focus:border-transparent text-sm placeholder:text-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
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
                                    minLength={6}
                                    disabled={isLoading}
                                    className="w-full px-4 py-2.5 pr-10 bg-[#F7F7F8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1CB3C2] focus:border-transparent text-sm placeholder:text-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                    disabled={isLoading}
                                >
                                    {showPassword ? (
                                        <FaEyeSlash className="w-5 h-5" />
                                    ) : (
                                        <FaEye className="w-5 h-5" />
                                    )}
                                </button>
                            </div>
                            <p className="text-xs text-gray-500 mt-1">
                                Must be at least 6 characters
                            </p>
                        </div>

                        {/* Terms Checkbox */}
                        <div className="flex items-start gap-2">
                            <input
                                type="checkbox"
                                id="agreeToTerms"
                                checked={agreeToTerms}
                                onChange={(e) => setAgreeToTerms(e.target.checked)}
                                disabled={isLoading}
                                className="mt-1 w-4 h-4 text-[#1CB3C2] border-gray-300 rounded focus:ring-[#1CB3C2] disabled:opacity-50"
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
                                className="w-full py-3 bg-[#03A4C7] text-white font-semibold rounded-lg hover:bg-[#028a9d] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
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