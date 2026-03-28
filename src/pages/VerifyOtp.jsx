import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import AuthPageShell from '../components/AuthPageShell.jsx';
import { apiPost } from '../api/authClient.js';
import { inputClass, labelClass, primaryButtonClass } from '../auth/uiClasses.js';

const RESEND_SECONDS = 60;

export default function VerifyOtp() {
    const navigate = useNavigate();
    const location = useLocation();
    const email = location.state?.email ? String(location.state.email).trim().toLowerCase() : '';

    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [otpError, setOtpError] = useState('');
    const [apiError, setApiError] = useState('');
    const [loading, setLoading] = useState(false);
    const [resendSec, setResendSec] = useState(RESEND_SECONDS);
    const otpRefs = useRef([]);

    useEffect(() => {
        if (!email) {
            navigate('/verify-email', { replace: true });
        }
    }, [email, navigate]);

    useEffect(() => {
        const id = setInterval(() => {
            setResendSec((s) => (s <= 0 ? 0 : s - 1));
        }, 1000);
        return () => clearInterval(id);
    }, []);

    const handleVerify = async (e) => {
        e.preventDefault();
        const code = otp.join('');
        if (code.length !== 6) {
            setOtpError('Enter the 6-digit code.');
            return;
        }
        setOtpError('');
        setApiError('');
        setLoading(true);
        try {
            await apiPost('/api/auth/verify-otp', { email, otp: code });
            navigate('/register', { state: { email }, replace: true });
        } catch (err) {
            setOtpError(err.message || 'Invalid verification code.');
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
        setOtpError('');
        setApiError('');
        setLoading(true);
        try {
            await apiPost('/api/auth/resend-otp', { email });
            setResendSec(RESEND_SECONDS);
        } catch (err) {
            setApiError(err.message || 'Could not resend code.');
        } finally {
            setLoading(false);
        }
    };

    if (!email) return null;

    return (
        <AuthPageShell title="Verify code" subtitle="Enter the 6-digit code sent to your email">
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
                    <form onSubmit={handleVerify} className="space-y-6">
                        <div>
                            <span className={labelClass}>OTP</span>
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
                        <button type="submit" disabled={loading} className={primaryButtonClass}>
                            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                            Verify
                        </button>
                        <button
                            type="button"
                            onClick={handleResend}
                            disabled={resendSec > 0 || loading}
                            className="w-full text-sm font-medium text-secondary-light/90 hover:text-secondary disabled:text-gray-500 disabled:cursor-not-allowed transition-colors py-1"
                        >
                            {resendSec > 0 ? `Resend in ${resendSec}s` : 'Resend Code'}
                        </button>
                    </form>
                </div>
            </div>
            <p className="text-xs text-gray-500 text-center mt-4">Code expires in 5 minutes.</p>
        </AuthPageShell>
    );
}
