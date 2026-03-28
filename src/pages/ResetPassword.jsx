import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import AuthPageShell from '../components/AuthPageShell.jsx';
import { apiPost } from '../api/authClient.js';
import { inputClass, labelClass, primaryButtonClass } from '../auth/uiClasses.js';

const RESEND_SECONDS = 60;

export default function ResetPassword() {
    const navigate = useNavigate();
    const location = useLocation();
    const email = location.state?.email ? String(location.state.email).trim().toLowerCase() : '';

    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [otpError, setOtpError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [apiError, setApiError] = useState('');
    const [loading, setLoading] = useState(false);
    const [resendSec, setResendSec] = useState(RESEND_SECONDS);
    const otpRefs = useRef([]);

    useEffect(() => {
        if (!email) {
            navigate('/forgot-password', { replace: true });
        }
    }, [email, navigate]);

    useEffect(() => {
        const id = setInterval(() => setResendSec((s) => (s <= 0 ? 0 : s - 1)), 1000);
        return () => clearInterval(id);
    }, []);

    const passwordOk = password.length >= 6;
    const formValid = otp.join('').length === 6 && passwordOk;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setApiError('');
        setOtpError('');
        setPasswordError('');
        const code = otp.join('');
        if (code.length !== 6) {
            setOtpError('Enter the 6-digit code.');
            return;
        }
        if (password.length < 6) {
            setPasswordError('Password must be at least 6 characters.');
            return;
        }
        setLoading(true);
        try {
            await apiPost('/api/auth/reset-password', { email, otp: code, password });
            navigate('/login', { replace: true, state: { passwordReset: true } });
        } catch (err) {
            setApiError(err.message || 'Could not reset password.');
        } finally {
            setLoading(false);
        }
    };

    const handleOtpChange = (index, val) => {
        const d = val.replace(/\D/g, '').slice(-1);
        const next = [...otp];
        next[index] = d;
        setOtp(next);
        setOtpError('');
        if (d && index < 5) otpRefs.current[index + 1]?.focus();
    };

    const handleOtpKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            otpRefs.current[index - 1]?.focus();
        }
    };

    const handleOtpPaste = (e) => {
        e.preventDefault();
        const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
        if (pasted.length < 6) return;
        setOtp(pasted.split(''));
        setOtpError('');
        otpRefs.current[5]?.focus();
    };

    const handleResend = async () => {
        if (resendSec > 0 || loading) return;
        setApiError('');
        setLoading(true);
        try {
            await apiPost('/api/auth/forgot-password', { email });
            setResendSec(RESEND_SECONDS);
        } catch (err) {
            setApiError(err.message || 'Could not resend code.');
        } finally {
            setLoading(false);
        }
    };

    if (!email) return null;

    return (
        <AuthPageShell title="Reset password" subtitle="Enter the code and your new password">
            <div className="relative w-full rounded-3xl p-1 bg-gradient-to-b from-white/10 to-transparent">
                <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-3xl pointer-events-none" />
                <div className="relative glass-card rounded-[22px] p-6 sm:p-8 border border-white/10 w-full bg-black/60 shadow-2xl">
                    <p className="text-xs text-gray-500 mb-4 break-all">{email}</p>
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
                            <span className={labelClass}>Verification code</span>
                            <div
                                className="grid grid-cols-6 gap-1.5 sm:gap-2 w-full"
                                onPaste={handleOtpPaste}
                            >
                                {otp.map((digit, i) => (
                                    <input
                                        key={i}
                                        ref={(el) => {
                                            otpRefs.current[i] = el;
                                        }}
                                        type="text"
                                        inputMode="numeric"
                                        maxLength={1}
                                        value={digit}
                                        onChange={(e) => handleOtpChange(i, e.target.value)}
                                        onKeyDown={(e) => handleOtpKeyDown(i, e)}
                                        className={`${inputClass} text-center text-base sm:text-lg font-mono tabular-nums px-0 py-3 min-w-0`}
                                        aria-label={`Digit ${i + 1}`}
                                        autoComplete="one-time-code"
                                    />
                                ))}
                            </div>
                            {otpError && (
                                <p className="mt-2 text-sm text-red-400" role="alert">
                                    {otpError}
                                </p>
                            )}
                        </div>
                        <div>
                            <label htmlFor="rp-password" className={labelClass}>
                                New password
                            </label>
                            <div className="relative">
                                <input
                                    id="rp-password"
                                    type={showPassword ? 'text' : 'password'}
                                    autoComplete="new-password"
                                    value={password}
                                    onChange={(e) => {
                                        setPassword(e.target.value);
                                        setPasswordError('');
                                        setApiError('');
                                    }}
                                    placeholder="At least 6 characters"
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
                        </div>
                        <button
                            type="submit"
                            disabled={loading || !formValid}
                            className={primaryButtonClass}
                        >
                            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                            Update password
                        </button>
                        <button
                            type="button"
                            onClick={handleResend}
                            disabled={resendSec > 0 || loading}
                            className="w-full text-sm font-medium text-secondary-light/90 hover:text-secondary disabled:text-gray-500 disabled:cursor-not-allowed transition-colors py-1"
                        >
                            {resendSec > 0 ? `Resend code in ${resendSec}s` : 'Resend code'}
                        </button>
                    </form>
                </div>
            </div>
            <p className="text-xs text-gray-500 text-center mt-4">Code expires in 5 minutes.</p>
        </AuthPageShell>
    );
}
