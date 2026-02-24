'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FaGoogle, FaEye, FaEyeSlash } from 'react-icons/fa';
import { authApi } from '@/services/api/auth.api';
import { signInWithGoogle } from '@/lib/firebase';

const getPasswordStrength = (pw: string): { label: string; color: string; width: string } => {
    if (!pw) return { label: '', color: '', width: '0%' };
    const hasLetter = /[a-zA-Z]/.test(pw);
    const hasNumber = /[0-9]/.test(pw);
    const hasSpecial = /[^a-zA-Z0-9]/.test(pw);
    if (pw.length >= 8 && hasLetter && hasNumber && hasSpecial) {
        return { label: 'Strong', color: 'bg-green-500', width: '100%' };
    }
    if (pw.length >= 6 && ((hasLetter && hasNumber) || hasSpecial)) {
        return { label: 'Medium', color: 'bg-yellow-400', width: '66%' };
    }
    return { label: 'Weak', color: 'bg-red-500', width: '33%' };
};

const SignUpPage = () => {
    const router = useRouter();

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const [fieldErrors, setFieldErrors] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [agreeToTerms, setAgreeToTerms] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const strength = getPasswordStrength(formData.password);

    const validators = {
        fullName: (v: string) => {
            if (!v.trim()) return 'Full name is required';
            if (v.trim().length < 2) return 'Name must be at least 2 characters';
            return '';
        },
        email: (v: string) => {
            if (!v) return 'Email is required';
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Enter a valid email address';
            return '';
        },
        password: (v: string) => {
            if (!v) return 'Password is required';
            if (v.length < 6) return 'Password must be at least 6 characters';
            return '';
        },
        confirmPassword: (v: string, pw: string) => {
            if (!v) return 'Please confirm your password';
            if (v !== pw) return 'Passwords do not match';
            return '';
        },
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
        if (name === 'fullName') {
            setFieldErrors(prev => ({ ...prev, fullName: validators.fullName(value) }));
        } else if (name === 'email') {
            setFieldErrors(prev => ({ ...prev, email: validators.email(value) }));
        } else if (name === 'password') {
            setFieldErrors(prev => ({ ...prev, password: validators.password(value) }));
        } else if (name === 'confirmPassword') {
            setFieldErrors(prev => ({ ...prev, confirmPassword: validators.confirmPassword(value, formData.password) }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const errs = {
            fullName: validators.fullName(formData.fullName),
            email: validators.email(formData.email),
            password: validators.password(formData.password),
            confirmPassword: validators.confirmPassword(formData.confirmPassword, formData.password),
        };
        if (Object.values(errs).some(Boolean)) {
            setFieldErrors(errs);
            return;
        }

        if (!agreeToTerms) {
            setError('Please agree to the terms of use and privacy policy');
            return;
        }

        setError(null);
        setIsLoading(true);

        try {
            await authApi.signup({
                name: formData.fullName,
                email: formData.email,
                password: formData.password,
            });

            router.push('/');

        } catch (err: unknown) {
            const apiErr = err as { message?: string };
            setError(apiErr.message || 'Failed to create account. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleGoogleSignUp = async () => {
        setError(null);
        setIsLoading(true);

        try {
            const { idToken, user } = await signInWithGoogle();

            await authApi.googleAuth({
                id_token: idToken,
                name: user.name,
                email: user.email,
                photo: user.photo,
            });

            router.push('/');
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

    return (
        <div className="min-h-screen bg-[#EBF2F3] flex items-center justify-center px-4 py-8">
            {/* Main Card */}
            <div className="w-full max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8 md:p-10">

                <div className='max-w-md mx-auto'>
                    {/* Title */}
                    <h1 className="text-2xl font-bold text-black text-center mb-6" style={{ fontFamily: "var(--font-ibm)" }}>
                        Sign Up
                    </h1>

                    {/* Social Sign Up */}
                    <div className="flex gap-4 mb-6" style={{ fontFamily: "var(--font-poppins)" }}>
                        <button
                            type="button"
                            onClick={handleGoogleSignUp}
                            disabled={isLoading}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#F7F7F8] hover:bg-[#CECECE] rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <FaGoogle className="w-5 h-5 text-[#4285F4]" />
                            <span className="text-sm font-medium text-gray-700">Continue with Google</span>
                        </button>
                    </div>

                    {/* Divider */}
                    <div className="flex items-center gap-4 mb-6">
                        <div className="flex-1 h-px bg-gray-300"></div>
                        <span className="text-sm text-gray-500">Or</span>
                        <div className="flex-1 h-px bg-gray-300"></div>
                    </div>

                    {/* Global Error */}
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
                                onBlur={handleBlur}
                                placeholder="John Doe"
                                disabled={isLoading}
                                className={`w-full px-4 py-2.5 bg-[#F7F7F8] rounded-lg focus:outline-none focus:ring-2 focus:border-transparent text-sm placeholder:text-gray-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all ${
                                    fieldErrors.fullName ? 'ring-2 ring-red-400 bg-red-50' : 'focus:ring-[#1CB3C2]'
                                }`}
                            />
                            {fieldErrors.fullName && (
                                <FieldError message={fieldErrors.fullName} />
                            )}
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
                                onBlur={handleBlur}
                                placeholder="example@gmail.com"
                                disabled={isLoading}
                                className={`w-full px-4 py-2.5 bg-[#F7F7F8] rounded-lg focus:outline-none focus:ring-2 focus:border-transparent text-sm placeholder:text-gray-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all ${
                                    fieldErrors.email ? 'ring-2 ring-red-400 bg-red-50' : 'focus:ring-[#1CB3C2]'
                                }`}
                            />
                            {fieldErrors.email && (
                                <FieldError message={fieldErrors.email} />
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
                                        fieldErrors.password ? 'ring-2 ring-red-400 bg-red-50' : 'focus:ring-[#1CB3C2]'
                                    }`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                    disabled={isLoading}
                                >
                                    {showPassword ? <FaEyeSlash className="w-5 h-5" /> : <FaEye className="w-5 h-5" />}
                                </button>
                            </div>

                            {/* Password Strength Meter */}
                            {formData.password && (
                                <div className="mt-2">
                                    <div className="flex items-center gap-2">
                                        <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full rounded-full transition-all duration-300 ${strength.color}`}
                                                style={{ width: strength.width }}
                                            />
                                        </div>
                                        <span className={`text-xs font-medium ${
                                            strength.label === 'Strong' ? 'text-green-600' :
                                            strength.label === 'Medium' ? 'text-yellow-600' : 'text-red-600'
                                        }`}>
                                            {strength.label}
                                        </span>
                                    </div>
                                </div>
                            )}

                            {fieldErrors.password && (
                                <FieldError message={fieldErrors.password} />
                            )}
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1.5">
                                Confirm Password
                            </label>
                            <div className="relative">
                                <input
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    placeholder="••••••••"
                                    disabled={isLoading}
                                    className={`w-full px-4 py-2.5 pr-10 bg-[#F7F7F8] rounded-lg focus:outline-none focus:ring-2 focus:border-transparent text-sm placeholder:text-gray-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all ${
                                        fieldErrors.confirmPassword ? 'ring-2 ring-red-400 bg-red-50' :
                                        formData.confirmPassword && formData.confirmPassword === formData.password ? 'ring-2 ring-green-400' :
                                        'focus:ring-[#1CB3C2]'
                                    }`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                    disabled={isLoading}
                                >
                                    {showConfirmPassword ? <FaEyeSlash className="w-5 h-5" /> : <FaEye className="w-5 h-5" />}
                                </button>
                            </div>
                            {fieldErrors.confirmPassword && (
                                <FieldError message={fieldErrors.confirmPassword} />
                            )}
                            {!fieldErrors.confirmPassword && formData.confirmPassword && formData.confirmPassword === formData.password && (
                                <p className="mt-1 text-xs text-green-600 flex items-center gap-1">
                                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                    Passwords match
                                </p>
                            )}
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

function FieldError({ message }: { message: string }) {
    return (
        <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
            <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {message}
        </p>
    );
}

export default SignUpPage;
