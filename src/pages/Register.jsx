import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    ArrowLeft,
    ChevronDown,
    Cpu,
    Eye,
    EyeOff,
    Globe,
    Loader2,
} from 'lucide-react';
import { apiPost } from '../api/authClient.js';
import { inputClass, labelClass, primaryButtonClass } from '../auth/uiClasses.js';

const COUNTRY_CODES = [
    { code: '+1', label: '+1' },
    { code: '+44', label: '+44' },
    { code: '+91', label: '+91' },
    { code: '+86', label: '+86' },
    { code: '+81', label: '+81' },
    { code: '+49', label: '+49' },
    { code: '+33', label: '+33' },
    { code: '+971', label: '+971' },
    { code: '+966', label: '+966' },
];

function validateUsername(u) {
    const s = String(u || '').trim();
    if (s.length < 1 || s.length > 30) return 'Username must be 1–30 characters.';
    if (!/^[\w.-]+$/.test(s)) return 'Use letters, numbers, dots, underscores, or hyphens.';
    return '';
}

export default function Register() {
    const navigate = useNavigate();
    const location = useLocation();
    const verifiedEmail = location.state?.email ? String(location.state.email).trim().toLowerCase() : '';

    const [username, setUsername] = useState('');
    const [dialCode, setDialCode] = useState('+1');
    const [phoneLocal, setPhoneLocal] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [inviteCode, setInviteCode] = useState(location.state?.inviteCode || '');

    const [apiError, setApiError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!verifiedEmail) {
            navigate('/verify-email', { replace: true });
        }
    }, [verifiedEmail, navigate]);

    const phoneFull = useMemo(() => {
        const digits = phoneLocal.replace(/\D/g, '');
        return `${dialCode}${digits}`;
    }, [dialCode, phoneLocal]);

    const fieldErrors = useMemo(() => {
        const u = validateUsername(username);
        const p =
            password.length > 0 && password.length < 6
                ? 'Password must be at least 6 characters.'
                : '';
        const ph = phoneLocal.replace(/\D/g, '').length < 6 ? 'Enter a valid phone number.' : '';
        return { username: u, password: p, phone: ph };
    }, [username, password, phoneLocal]);

    const formValid =
        !fieldErrors.username &&
        !fieldErrors.password &&
        !fieldErrors.phone &&
        username.trim().length > 0 &&
        password.length >= 6 &&
        phoneLocal.replace(/\D/g, '').length >= 6;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setApiError('');
        if (!formValid) return;

        setLoading(true);
        try {
            await apiPost('/api/auth/register', {
                username: username.trim(),
                phone: phoneFull,
                email: verifiedEmail,
                password,
                inviteCode: inviteCode.trim() || undefined,
            });
            navigate('/login', { replace: true, state: { registered: true } });
        } catch (err) {
            setApiError(err.message || 'Registration failed.');
        } finally {
            setLoading(false);
        }
    };

    const goBack = () => {
        if (window.history.length > 1) navigate(-1);
        else navigate('/');
    };

    if (!verifiedEmail) return null;

    return (
        <div className="min-h-screen bg-dark relative selection:bg-primary/30 selection:text-white overflow-x-hidden">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none animate-blob" />
            <div className="absolute top-[20%] right-[-10%] w-[35%] h-[45%] bg-secondary/10 rounded-full blur-[150px] mix-blend-screen pointer-events-none animate-blob animation-delay-2000" />
            <div className="absolute bottom-[-10%] left-[20%] w-[50%] h-[40%] bg-primary-dark/20 rounded-full blur-[150px] mix-blend-screen pointer-events-none animate-blob animation-delay-4000" />
            <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/stardust.png')] opacity-20 pointer-events-none mix-blend-overlay" />

            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="relative z-10 w-full max-w-md mx-auto px-4 sm:px-6 py-6 sm:py-10 pb-16"
            >
                <div className="flex items-center justify-between mb-8">
                    <button
                        type="button"
                        onClick={goBack}
                        className="p-2 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                        aria-label="Go back"
                    >
                        <ArrowLeft className="w-6 h-6" />
                    </button>
                    <button
                        type="button"
                        className="p-2 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                        aria-label="Language"
                    >
                        <Globe className="w-6 h-6" />
                    </button>
                </div>

                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center gap-2 mb-4">
                        <div className="p-2 bg-gradient-to-br from-primary-light to-secondary rounded-xl text-dark">
                            <Cpu size={24} strokeWidth={2.5} />
                        </div>
                        <span className="text-2xl font-bold tracking-tight text-white">
                            By<span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-secondary">get</span>
                        </span>
                    </div>
                    <h1 className="text-2xl font-bold text-white">Hello</h1>
                    <p className="text-gray-400 mt-1 text-sm sm:text-base">Welcome To Byget</p>
                </div>

                <div className="relative w-full rounded-3xl p-1 bg-gradient-to-b from-white/10 to-transparent mb-8">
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

                        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                            <div>
                                <label htmlFor="reg-username" className={labelClass}>
                                    Username
                                </label>
                                <input
                                    id="reg-username"
                                    type="text"
                                    autoComplete="username"
                                    value={username}
                                    onChange={(e) => {
                                        setUsername(e.target.value);
                                        setApiError('');
                                    }}
                                    placeholder="Username consists of 1–30 characters"
                                    className={inputClass}
                                    aria-invalid={!!fieldErrors.username}
                                />
                                {fieldErrors.username && (
                                    <p className="mt-1.5 text-sm text-red-400" role="alert">
                                        {fieldErrors.username}
                                    </p>
                                )}
                            </div>

                            <div>
                                <span className={labelClass}>Mobile Phone Number</span>
                                <div className="flex gap-0 items-stretch rounded-xl border border-white/10 bg-white/5 focus-within:ring-2 focus-within:ring-primary/40 focus-within:border-primary/40 overflow-hidden">
                                    <div className="relative shrink-0 w-[5.25rem] sm:w-28 border-r border-white/10">
                                        <select
                                            value={dialCode}
                                            onChange={(e) => setDialCode(e.target.value)}
                                            className="w-full h-full min-h-[48px] rounded-none border-0 bg-transparent px-3 py-3 text-white text-[15px] appearance-none cursor-pointer pr-8 focus:outline-none focus:ring-0"
                                            aria-label="Country code"
                                        >
                                            {COUNTRY_CODES.map((c) => (
                                                <option key={c.code} value={c.code} className="bg-dark">
                                                    {c.label}
                                                </option>
                                            ))}
                                        </select>
                                        <ChevronDown
                                            className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
                                            aria-hidden
                                        />
                                    </div>
                                    <input
                                        id="reg-phone"
                                        type="tel"
                                        inputMode="numeric"
                                        autoComplete="tel-national"
                                        value={phoneLocal}
                                        onChange={(e) => {
                                            setPhoneLocal(e.target.value);
                                            setApiError('');
                                        }}
                                        placeholder="Mobile phone number"
                                        className="flex-1 min-w-0 min-h-[48px] rounded-none border-0 bg-transparent px-4 py-3 text-white placeholder:text-gray-500 text-[15px] focus:outline-none focus:ring-0"
                                        aria-invalid={!!fieldErrors.phone}
                                    />
                                </div>
                                {fieldErrors.phone && (
                                    <p className="mt-1.5 text-sm text-red-400" role="alert">
                                        {fieldErrors.phone}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="reg-email" className={labelClass}>
                                    Email
                                </label>
                                <input
                                    id="reg-email"
                                    type="email"
                                    readOnly
                                    value={verifiedEmail}
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label htmlFor="reg-password" className={labelClass}>
                                    Password
                                </label>
                                <div className="relative">
                                    <input
                                        id="reg-password"
                                        type={showPassword ? 'text' : 'password'}
                                        autoComplete="new-password"
                                        value={password}
                                        onChange={(e) => {
                                            setPassword(e.target.value);
                                            setApiError('');
                                        }}
                                        placeholder="Please enter password"
                                        className={`${inputClass} pr-11`}
                                        aria-invalid={!!fieldErrors.password}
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
                                {fieldErrors.password && (
                                    <p className="mt-1.5 text-sm text-red-400" role="alert">
                                        {fieldErrors.password}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="reg-invite" className={labelClass}>
                                    Invitation Code <span className="text-gray-500 font-normal">(optional)</span>
                                </label>
                                <input
                                    id="reg-invite"
                                    type="text"
                                    value={inviteCode}
                                    onChange={(e) => {
                                        setInviteCode(e.target.value);
                                        setApiError('');
                                    }}
                                    placeholder="Invitation code"
                                    className={inputClass}
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={!formValid || loading}
                                className={primaryButtonClass}
                            >
                                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                                Register
                            </button>
                        </form>
                    </div>
                </div>

                <p className="text-center text-xs text-gray-500 leading-relaxed px-1 mb-6">
                    Registering means that I agree to Byget{' '}
                    <a href="#" className="text-secondary-light hover:text-secondary transition-colors">
                        Service Agreement
                    </a>{' '}
                    and{' '}
                    <a href="#" className="text-secondary-light hover:text-secondary transition-colors">
                        Privacy Policy
                    </a>
                    .
                </p>

                <p className="text-center text-sm text-gray-400 mb-8">
                    Already have an account?{' '}
                    <Link to="/login" className="text-secondary-light hover:text-secondary font-medium transition-colors">
                        Log In Now
                    </Link>
                </p>

                <div className="flex items-center gap-3 mb-8">
                    <div className="flex-1 h-px bg-white/10" />
                    <span className="text-xs text-gray-500 uppercase tracking-wider">or</span>
                    <div className="flex-1 h-px bg-white/10" />
                </div>

                <button
                    type="button"
                    className="w-full p-[1.5px] rounded-xl bg-gradient-to-r from-white/20 to-white/5 hover:from-primary-light/30 hover:to-secondary/20 transition-all"
                >
                    <span className="flex items-center justify-center gap-2 w-full bg-dark/90 backdrop-blur-md px-6 py-3.5 rounded-[11px] font-semibold text-sm text-white border border-white/10">
                        <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden>
                            <path
                                fill="currentColor"
                                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                            />
                            <path
                                fill="currentColor"
                                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                            />
                            <path
                                fill="currentColor"
                                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                            />
                            <path
                                fill="currentColor"
                                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                            />
                        </svg>
                        Google
                    </span>
                </button>
            </motion.div>
        </div>
    );
}
