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
    const [fieldErrors, setFieldErrors] = useState({
        email: '',
        password: '',
    });
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const validateEmail = (value: string) => {
        if (!value) return 'Email is required';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Enter a valid email address';
        return '';
    };

    const validatePassword = (value: string) => {
        if (!value) return 'Password is required';
        return '';
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (error) setError(null);
        if (fieldErrors[name as keyof typeof fieldErrors]) {
            setFieldErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        if (name === 'email') {
            setFieldErrors(prev => ({ ...prev, email: validateEmail(value) }));
        } else if (name === 'password') {
            setFieldErrors(prev => ({ ...prev, password: validatePassword(value) }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const emailErr = validateEmail(formData.email);
        const passwordErr = validatePassword(formData.password);
        if (emailErr || passwordErr) {
            setFieldErrors({ email: emailErr, password: passwordErr });
            return;
        }

        setError(null);
        setIsLoading(true);

        try {
            const response = await authApi.login({
                email: formData.email,
                password: formData.password,
            });

            if (rememberMe) {
                localStorage.setItem('remember_me', 'true');
            } else {
                localStorage.removeItem('remember_me');
            }

            if (response.user.role_name === 'admin') {
                router.push('/admin/dashboard');
            } else {
                router.push('/');
            }

        } catch (err: unknown) {
            const apiErr = err as { message?: string };
            setError(apiErr.message || 'Invalid email or password. Please try again.');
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

            if (response.user.role_name === 'admin') {
                router.push('/admin/dashboard');
            } else {
                router.push('/');
            }
        } catch (err: unknown) {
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
        // Facebook login coming soon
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
                            disabled={isLoading}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#F7F7F8] hover:bg-[#CECECE] rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <FaGoogle className="w-4 h-4 text-[#4285F4]" />
                            <span className="text-sm font-medium text-gray-700">Google</span>
                        </button>

                        <button
                            type="button"
                            onClick={handleFacebookLogin}
                            disabled
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#F7F7F8] rounded-lg opacity-40 cursor-not-allowed"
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

                    {/* Global Error Message */}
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
                                onBlur={handleBlur}
                                placeholder="example@gmail.com"
                                disabled={isLoading}
                                className={`w-full px-4 py-2.5 bg-[#F7F7F8] rounded-lg focus:outline-none focus:ring-2 focus:border-transparent text-sm placeholder:text-gray-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all ${
                                    fieldErrors.email
                                        ? 'ring-2 ring-red-400 bg-red-50'
                                        : 'focus:ring-[#1CB3C2]'
                                }`}
                            />
                            {fieldErrors.email && (
                                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                                    <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                    </svg>
                                    {fieldErrors.email}
                                </p>
                            )}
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
                                    onBlur={handleBlur}
                                    placeholder="••••••••"
                                    disabled={isLoading}
                                    className={`w-full px-4 py-2.5 pr-10 bg-[#F7F7F8] rounded-lg focus:outline-none focus:ring-2 focus:border-transparent text-sm placeholder:text-gray-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all ${
                                        fieldErrors.password
                                            ? 'ring-2 ring-red-400 bg-red-50'
                                            : 'focus:ring-[#1CB3C2]'
                                    }`}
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
                            {fieldErrors.password && (
                                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                                    <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                    </svg>
                                    {fieldErrors.password}
                                </p>
                            )}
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
