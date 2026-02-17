'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FaGoogle, FaFacebook, FaEye, FaEyeSlash } from 'react-icons/fa';
import { authApi } from '@/services/api/auth.api';
import { signInWithGoogle } from '@/lib/firebase';

const LoginPage = () => {
    const router = useRouter();

    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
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

        // Basic validation
        if (!formData.email || !formData.password) {
            setError('Please enter both email and password');
            return;
        }

        setIsLoading(true);

        try {
            // Call login API
            const response = await authApi.login({
                email: formData.email,
                password: formData.password,
            });

            console.log('✅ Login successful:', response);

            // Handle remember me
            if (rememberMe) {
                localStorage.setItem('remember_me', 'true');
            } else {
                localStorage.removeItem('remember_me');
            }

            // Show success message
            alert(`Welcome back, ${response.user.name}!`);

            // Redirect based on user role
            if (response.user.role_name === 'admin') {
                router.push('/admin/dashboard');
            } else {
                router.push('/');
            }

        } catch (err: any) {
            console.error('❌ Login error:', err);
            setError(err.message || 'Invalid email or password. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        setError(null);
        setIsLoading(true);

        try {
            const { idToken, user } = await signInWithGoogle();

            const response = await authApi.googleAuth({
                id_token: idToken,
                name: user.name,
                email: user.email,
                photo: user.photo,
            });

            console.log('✅ Google login successful:', response);

            if (response.user.role_name === 'admin') {
                router.push('/admin/dashboard');
            } else {
                router.push('/');
            }
        } catch (err: unknown) {
            console.error('❌ Google login error:', err);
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

    const handleFacebookLogin = () => {
        console.log('Facebook login clicked');
        alert('Facebook login coming soon!');
    };

    return (
        <div className="min-h-screen bg-[#EBF2F3] flex items-center justify-center px-4 py-8">
            {/* Main Card */}
            <div className="w-full max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8 md:p-10">
                <div className='max-w-md mx-auto'>
                    {/* Title */}
                    <h1 className="text-2xl font-bold text-black text-center mb-6" style={{ fontFamily: "var(--font-ibm)" }}>
                        Login
                    </h1>

                    {/* Social Login Buttons */}
                    <div className="flex gap-4 mb-6" style={{ fontFamily: "var(--font-poppins)" }}>
                        <button
                            type="button"
                            onClick={handleGoogleLogin}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#F7F7F8] hover:bg-[#CECECE] rounded-lg transition-colors"
                        >
                            <FaGoogle className="w-4 h-4 text-[#4285F4]" />
                            <span className="text-sm font-medium text-gray-700">Google</span>
                        </button>

                        <button
                            type="button"
                            onClick={handleFacebookLogin}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#F7F7F8] hover:bg-[#CECECE] rounded-lg transition-colors"
                        >
                            <FaFacebook className="w-4 h-4 text-[#1877F2]" />
                            <span className="text-sm font-medium text-gray-700">Facebook</span>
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

                    {/* Login Form */}
                    <form onSubmit={handleSubmit} className="space-y-5" style={{ fontFamily: "var(--font-poppins)" }}>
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
                        </div>

                        {/* Remember Me & Reset Password */}
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    id="rememberMe"
                                    checked={rememberMe}
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                    disabled={isLoading}
                                    className="w-4 h-4 text-[#1CB3C2] border-gray-300 rounded focus:ring-[#1CB3C2] disabled:opacity-50"
                                />
                                <label htmlFor="rememberMe" className="text-sm text-gray-600">
                                    Remember me
                                </label>
                            </div>
                            <Link
                                href="/reset-password"
                                className="text-sm text-[#03A4C7] hover:underline"
                            >
                                Reset Password?
                            </Link>
                        </div>

                        {/* Submit Button */}
                        <div className='max-w-xs mx-auto items-center'>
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
                                        Logging in...
                                    </span>
                                ) : (
                                    'Log in'
                                )}
                            </button>
                        </div>
                    </form>

                    {/* Sign Up Link */}
                    <p className="text-center text-sm text-gray-600 mt-6">
                        Don&apos;t have account yet?{' '}
                        <Link href="/Sign-up" className="text-[#03A4C7] font-medium hover:underline">
                            New Account
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;