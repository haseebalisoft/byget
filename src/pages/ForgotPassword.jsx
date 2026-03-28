import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import AuthPageShell from '../components/AuthPageShell.jsx';
import { apiPost } from '../api/authClient.js';
import { inputClass, labelClass, primaryButtonClass } from '../auth/uiClasses.js';

function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim());
}

export default function ForgotPassword() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [fieldError, setFieldError] = useState('');
    const [apiError, setApiError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setApiError('');
        setFieldError('');
        const trimmed = email.trim();
        if (!trimmed) {
            setFieldError('Please enter your email.');
            return;
        }
        if (!isValidEmail(trimmed)) {
            setFieldError('Please enter a valid email.');
            return;
        }
        const normalized = trimmed.toLowerCase();
        setLoading(true);
        try {
            await apiPost('/api/auth/forgot-password', { email: normalized });
            navigate('/reset-password', { state: { email: normalized }, replace: true });
        } catch (err) {
            setApiError(err.message || 'Could not send reset code.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthPageShell title="Forgot password" subtitle="Enter your email to receive a reset code">
            <div className="relative w-full rounded-3xl p-1 bg-gradient-to-b from-white/10 to-transparent">
                <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-3xl pointer-events-none" />
                <div className="relative glass-card rounded-[22px] p-6 sm:p-8 border border-white/10 w-full bg-black/60 shadow-2xl">
                    {apiError && (
                        <div
                            className="mb-4 p-3 rounded-xl text-sm bg-red-500/10 border border-red-500/25 text-red-300"
                            role="alert"
                        >
                            {apiError}
                        </div>
                    )}
                    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                        <div>
                            <label htmlFor="fp-email" className={labelClass}>
                                Email
                            </label>
                            <input
                                id="fp-email"
                                type="email"
                                autoComplete="email"
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    setFieldError('');
                                    setApiError('');
                                }}
                                placeholder="you@example.com"
                                className={inputClass}
                                aria-invalid={!!fieldError}
                            />
                            {fieldError && (
                                <p className="mt-1.5 text-sm text-red-400" role="alert">
                                    {fieldError}
                                </p>
                            )}
                        </div>
                        <button type="submit" disabled={loading} className={primaryButtonClass}>
                            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                            Send reset code
                        </button>
                    </form>
                </div>
            </div>
            <p className="text-center text-sm text-gray-500 mt-6 max-w-sm mx-auto">
                If an account exists, you will receive a 6-digit code by email.
            </p>
        </AuthPageShell>
    );
}
