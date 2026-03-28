import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import AuthPageShell from '../components/AuthPageShell.jsx';
import { apiPost } from '../api/authClient.js';
import { inputClass, labelClass, primaryButtonClass } from '../auth/uiClasses.js';

function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim());
}

export default function Login() {
    const navigate = useNavigate();
    const location = useLocation();
    const showPasswordResetOk = !!location.state?.passwordReset;
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [apiError, setApiError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setApiError('');
        setEmailError('');
        setPasswordError('');
        const em = email.trim();
        if (!em) {
            setEmailError('Please enter your email.');
            return;
        }
        if (!isValidEmail(em)) {
            setEmailError('Please enter a valid email.');
            return;
        }
        if (!password) {
            setPasswordError('Please enter your password.');
            return;
        }
        setLoading(true);
        try {
            await apiPost('/api/auth/login', { email: em.toLowerCase(), password });
            navigate('/home', { replace: true });
        } catch (err) {
            setApiError(err.message || 'Login failed.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthPageShell title="Hello" subtitle="Sign in to Byget">
            <div className="relative w-full rounded-3xl p-1 bg-gradient-to-b from-white/10 to-transparent mb-6">
                <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-3xl pointer-events-none" />
                <div className="relative glass-card rounded-[22px] p-6 sm:p-8 border border-white/10 w-full bg-black/60 shadow-2xl">
                    {showPasswordResetOk && (
                        <div
                            className="mb-4 p-3 rounded-xl text-sm bg-emerald-500/10 border border-emerald-500/25 text-emerald-300"
                            role="status"
                        >
                            Password updated. You can sign in now.
                        </div>
                    )}
                    {apiError && (
                        <div
                            className="mb-4 p-3 rounded-xl text-sm bg-red-500/10 border border-red-500/25 text-red-300"
                            role="alert"
                        >
                            {apiError}
                        </div>
                    )}
                    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                        <div>
                            <label htmlFor="login-email" className={labelClass}>
                                Email
                            </label>
                            <input
                                id="login-email"
                                type="email"
                                autoComplete="email"
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    setEmailError('');
                                    setApiError('');
                                }}
                                placeholder="you@example.com"
                                className={inputClass}
                                aria-invalid={!!emailError}
                            />
                            {emailError && (
                                <p className="mt-1.5 text-sm text-red-400" role="alert">
                                    {emailError}
                                </p>
                            )}
                        </div>
                        <div>
                            <label htmlFor="login-password" className={labelClass}>
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    id="login-password"
                                    type={showPassword ? 'text' : 'password'}
                                    autoComplete="current-password"
                                    value={password}
                                    onChange={(e) => {
                                        setPassword(e.target.value);
                                        setPasswordError('');
                                        setApiError('');
                                    }}
                                    placeholder="Password"
                                    className={`${inputClass} pr-11`}
                                    aria-invalid={!!passwordError}
                                />
                                <button
                                    type="button"
                                    tabIndex={-1}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-white rounded-lg transition-colors"
                                    onClick={() => setShowPassword((v) => !v)}
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                >
                                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                            {passwordError && (
                                <p className="mt-1.5 text-sm text-red-400" role="alert">
                                    {passwordError}
                                </p>
                            )}
                            <div className="flex justify-end pt-1">
                                <button
                                    type="button"
                                    onClick={() => navigate('/forgot-password')}
                                    className="text-sm text-secondary-light hover:text-secondary transition-colors"
                                >
                                    Forgot password?
                                </button>
                            </div>
                        </div>
                        <button type="submit" disabled={loading} className={primaryButtonClass}>
                            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                            Log In
                        </button>
                    </form>
                </div>
            </div>

            <p className="text-center text-sm text-gray-400">
                <button
                    type="button"
                    onClick={() => navigate('/verify-email')}
                    className="text-secondary-light hover:text-secondary font-medium transition-colors"
                >
                    Create Account
                </button>
            </p>
        </AuthPageShell>
    );
}
