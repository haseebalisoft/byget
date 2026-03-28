import { useState, useEffect } from 'react';
import TaskTab from './TaskTab.jsx';
import MiningTab from './MiningTab.jsx';
import {
    Asterisk,
    Headphones,
    Globe,
    Bell,
    ArrowUp,
    ArrowDown,
    Cpu,
    BadgeCheck,
    Smartphone,
    Gift,
    Gem,
    Users,
    HelpCircle,
    Check,
    House,
    Clock,
    Pickaxe,
    Wallet,
    User,
} from 'lucide-react';

const BG = '#0a0f1e';
const CARD = '#0d1526';
const CARD_ALT = '#111827';
const ACCENT = '#00b4d8';
const ACCENT_2 = '#0077b6';
const MUTED = '#6b7280';
const GREEN = '#22c55e';
const PILL_BG = '#1a2540';

export default function ByeGetMiningApp() {
    const [activeTab, setActiveTab] = useState('home');
    const [claimState, setClaimState] = useState('idle');
    const [progressPct, setProgressPct] = useState(0);

    useEffect(() => {
        const id = setTimeout(() => setProgressPct(20), 120);
        return () => clearTimeout(id);
    }, []);

    const handleClaim = () => {
        if (claimState === 'claimed') return;
        setClaimState('claimed');
        setTimeout(() => setClaimState('idle'), 2500);
    };

    const navBtn =
        'flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#111827]/80 text-white transition-colors hover:border-[#00b4d8]/40 hover:text-[#00b4d8]';

    const steps = [
        {
            done: true,
            title: 'Bind Device',
            desc: 'After Successful Login, Bind The Device To Secure Your Account And Enable Mining.',
        },
        {
            done: false,
            title: 'Become A Member',
            desc: 'Only Members With Level VIP1 Or Above Can Mine',
        },
        {
            done: false,
            title: 'Stake',
            desc: 'You Need To Stake Before You Can Run Computing Power Package Mining.',
        },
        {
            done: false,
            title: 'Run GPU Computing Power Package',
            desc: 'Run The Computing Power Package To Start Mining',
        },
        {
            done: false,
            title: 'Distribute Income',
            desc: 'After The Operation Of The Computing Power Package Is Completed, The Mining Proceeds Will Be Distributed To The Wallet To Be Claimed.',
        },
    ];

    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');
        @keyframes orb-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(0, 180, 216, 0.45), 0 0 40px rgba(0, 119, 182, 0.25), inset 0 0 20px rgba(0, 0, 0, 0.6); }
          50% { box-shadow: 0 0 35px rgba(0, 180, 216, 0.75), 0 0 60px rgba(0, 180, 216, 0.35), inset 0 0 24px rgba(0, 0, 0, 0.5); }
        }
        @keyframes shimmer-move {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .sax-section { animation: fade-in-up 0.55s ease-out both; }
        .orb-animate { animation: orb-glow 2.4s ease-in-out infinite; }
        .partner-shimmer {
          background: linear-gradient(90deg, #1a2540 0%, #2a3f66 45%, #1a2540 90%);
          background-size: 200% 100%;
          animation: shimmer-move 2.5s linear infinite;
        }
      `}</style>

            <div
                className="min-h-screen flex justify-center font-[Inter,system-ui,sans-serif]"
                style={{ backgroundColor: BG }}
            >
                <div
                    className="relative w-full max-w-[430px] min-h-screen pb-28 shadow-2xl"
                    style={{ backgroundColor: BG, color: '#ffffff' }}
                >
                    {/* Top navbar */}
                       <header className="sax-section flex items-center justify-between px-4 pt-4 pb-3" style={{ animationDelay: '0ms' }}>
                        <div className="flex items-center gap-2">
                            <Asterisk className="h-6 w-6 text-[#00b4d8]" strokeWidth={2.5} />
                            <span
                                className="text-lg font-semibold tracking-wide text-white"
                                style={{ fontFamily: "'Orbitron', sans-serif" }}
                            >
                                SaxAi
                            </span>
                        </div>
                        <div className="flex items-center gap-2">
                            <button type="button" className={navBtn} aria-label="Support">
                                <Headphones className="h-[18px] w-[18px]" />
                            </button>
                            <button type="button" className={navBtn} aria-label="Language">
                                <Globe className="h-[18px] w-[18px]" />
                            </button>
                            <button type="button" className={navBtn} aria-label="Notifications">
                                <Bell className="h-[18px] w-[18px]" />
                            </button>
                        </div>
                    </header>

                    {activeTab === 'task' ? (
                        <TaskTab />
                    ) : activeTab === 'mining' ? (
                        <MiningTab />
                    ) : (
                        <>
                    {/* Hero / mining */}
                    <section
                        className="sax-section mx-3 rounded-2xl border border-white/[0.05] px-4 pb-6 pt-5"
                        style={{
                            animationDelay: '60ms',
                            background: `linear-gradient(180deg, ${ACCENT_2} 0%, ${BG} 72%)`,
                        }}
                    >
                        <p
                            className="text-center text-sm font-medium text-white/90"
                            style={{ fontFamily: "'Orbitron', sans-serif" }}
                        >
                            Free Mining Bonus
                        </p>
                        <div className="mt-2 flex items-center justify-center gap-2">
                            <span
                                className="text-2xl font-bold tracking-tight sm:text-[26px]"
                                style={{ fontFamily: "'Orbitron', sans-serif" }}
                            >
                                0.0033 USDT/Hour
                            </span>
                            <div className="flex flex-col gap-0.5">
                                <ArrowUp className="h-4 w-4" style={{ color: GREEN }} strokeWidth={2.5} />
                                <ArrowDown className="h-4 w-4 text-red-500" strokeWidth={2.5} />
                            </div>
                        </div>

                        <div className="relative mx-auto mt-6 flex h-36 w-36 items-center justify-center">
                            <div
                                className="orb-animate relative flex h-32 w-32 items-center justify-center rounded-full border border-white/10"
                                style={{
                                    background:
                                        'radial-gradient(circle at 30% 25%, #2a3a55 0%, #0d1526 45%, #050a14 100%)',
                                }}
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    className="relative z-10 h-14 w-14 text-[#00b4d8] drop-shadow-[0_0_14px_rgba(0,180,216,0.95)]"
                                    aria-hidden
                                >
                                    <path
                                        fill="currentColor"
                                        d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"
                                    />
                                </svg>
                            </div>
                        </div>

                        <div className="mt-5 flex flex-wrap justify-center gap-2">
                            {[
                                { Icon: Cpu, label: 'CPU / 2008 Tflops' },
                                { Icon: BadgeCheck, label: 'Staking Day / 0 Days' },
                                { Icon: Smartphone, label: 'Device / --' },
                            ].map(({ Icon, label }) => (
                                <div
                                    key={label}
                                    className="flex items-center gap-2 rounded-full border border-white/[0.06] px-3 py-2 text-xs text-white/90 backdrop-blur-md"
                                    style={{ backgroundColor: PILL_BG }}
                                >
                                    <Icon className="h-3.5 w-3.5 shrink-0 text-[#00b4d8]" strokeWidth={2} />
                                    <span className="whitespace-nowrap">{label}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Quick actions */}
                    <section
                        className="sax-section mx-3 mt-4 rounded-2xl border border-white/[0.05] px-3 py-5"
                        style={{ animationDelay: '120ms', backgroundColor: CARD }}
                    >
                        <div className="grid grid-cols-4 gap-3 text-center">
                            {[
                                { Icon: Gift, label: 'Task Center' },
                                { Icon: Gem, label: 'Membership Levels' },
                                { Icon: Users, label: 'My Team' },
                                { Icon: HelpCircle, label: 'Operation Tutorial' },
                            ].map(({ Icon, label }) => (
                                <button
                                    key={label}
                                    type="button"
                                    className="flex flex-col items-center gap-2 rounded-xl p-1 transition-transform active:scale-95"
                                >
                                    <span
                                        className="flex h-12 w-12 items-center justify-center rounded-full border border-white/[0.08] bg-[#111827] text-[#00b4d8] shadow-inner"
                                    >
                                        <Icon className="h-5 w-5" strokeWidth={2} />
                                    </span>
                                    <span className="text-[11px] leading-tight text-white/90">{label}</span>
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Profit stats */}
                    <section
                        className="sax-section mx-3 mt-4 grid grid-cols-2 gap-3"
                        style={{ animationDelay: '180ms' }}
                    >
                        <div
                            className="rounded-2xl border border-white/[0.05] px-4 py-4"
                            style={{ backgroundColor: CARD_ALT }}
                        >
                            <p className="text-xs" style={{ color: MUTED }}>
                                Today Profit
                            </p>
                            <p className="mt-1 text-xl font-semibold text-white">0$</p>
                        </div>
                        <div
                            className="rounded-2xl border border-white/[0.05] px-4 py-4"
                            style={{ backgroundColor: CARD_ALT }}
                        >
                            <p className="text-xs" style={{ color: MUTED }}>
                                Total Profit
                            </p>
                            <p className="mt-1 text-xl font-semibold text-white">0$</p>
                        </div>
                    </section>

                    {/* Free mining reward */}
                    <section
                        className="sax-section mx-3 mt-4 rounded-2xl border border-white/[0.05] px-4 py-4"
                        style={{ animationDelay: '220ms', backgroundColor: CARD }}
                    >
                        <div className="flex items-center justify-between gap-3">
                            <div>
                                <p className="text-sm text-white/90">Free Mining Reward</p>
                                <p className="mt-1 text-2xl font-bold text-white">0.565$</p>
                            </div>
                            <button
                                type="button"
                                onClick={handleClaim}
                                disabled={claimState === 'claimed'}
                                className="rounded-full px-6 py-2.5 text-sm font-semibold text-[#0a0f1e] transition-opacity disabled:opacity-90"
                                style={{ backgroundColor: ACCENT }}
                            >
                                {claimState === 'claimed' ? 'Claimed!' : 'Claim'}
                            </button>
                        </div>
                    </section>

                    {/* Referral banner */}
                    <section
                        className="sax-section relative mx-3 mt-4 overflow-hidden rounded-2xl border border-white/[0.08] px-4 py-6"
                        style={{
                            animationDelay: '260ms',
                            background: `linear-gradient(135deg, #071428 0%, ${ACCENT_2}55 40%, #0a1628 100%)`,
                            boxShadow:
                                'inset 0 0 60px rgba(0,180,216,0.12), 0 0 40px rgba(0,119,182,0.15)',
                        }}
                    >
                        <div
                            className="pointer-events-none absolute -right-6 -top-10 h-32 w-32 rounded-full opacity-40 blur-2xl"
                            style={{ background: 'radial-gradient(circle, #fbbf24 0%, transparent 70%)' }}
                        />
                        <div
                            className="pointer-events-none absolute inset-0 opacity-30"
                            style={{
                                background:
                                    'repeating-conic-gradient(from 0deg at 50% 120%, transparent 0deg 8deg, rgba(0,180,216,0.08) 8deg 16deg)',
                            }}
                        />
                        <div className="relative z-10 text-center">
                            <div
                                className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-amber-400/40 shadow-[0_0_24px_rgba(251,191,36,0.35)]"
                                style={{
                                    background:
                                        'radial-gradient(circle at 35% 30%, #fde68a 0%, #b45309 45%, #422006 100%)',
                                }}
                            >
                                <span className="text-2xl drop-shadow-md">🪙</span>
                            </div>
                            <h3
                                className="text-lg font-bold leading-snug text-white sm:text-xl"
                                style={{ fontFamily: "'Orbitron', sans-serif" }}
                            >
                                UP TO 6.5% LIFETIME COMMISSION
                            </h3>
                            <p className="mt-2 text-sm" style={{ color: MUTED }}>
                                Invite Friends · Earn Lifetime Rewards
                            </p>
                            <button
                                type="button"
                                className="mt-4 rounded-full border border-white/25 bg-[#0a1424] px-8 py-2.5 text-xs font-bold tracking-wider text-white transition-colors hover:border-[#00b4d8]/50 hover:text-[#00b4d8]"
                                style={{ fontFamily: "'Orbitron', sans-serif" }}
                            >
                                INVITE NOW
                            </button>
                        </div>
                    </section>

                    {/* Mining process */}
                    <section className="sax-section mx-3 mt-6 px-1" style={{ animationDelay: '300ms' }}>
                        <h2
                            className="text-center text-xl font-bold text-white"
                            style={{ fontFamily: "'Orbitron', sans-serif" }}
                        >
                            Mining Process
                        </h2>
                        <p className="mt-1 text-center text-sm" style={{ color: MUTED }}>
                            Your Progress
                        </p>
                        <p className="mt-3 text-center text-xs leading-relaxed" style={{ color: MUTED }}>
                            Complete The Following Tasks To Start Your Journey To Wealth
                        </p>

                        <div
                            className="mt-4 rounded-2xl border border-white/[0.05] px-4 py-4"
                            style={{ backgroundColor: CARD }}
                        >
                            <div className="mb-2 flex items-center justify-between text-xs">
                                <span style={{ color: MUTED }}>Progress</span>
                                <span className="font-medium text-[#00b4d8]">20 %</span>
                            </div>
                            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#111827]">
                                <div
                                    className="h-full rounded-full bg-[#00b4d8] transition-[width] duration-1000 ease-out"
                                    style={{ width: `${progressPct}%` }}
                                />
                            </div>

                            <ul className="mt-6 space-y-4">
                                {steps.map((step, i) => (
                                    <li
                                        key={step.title}
                                        className={`flex gap-3 border-b border-white/[0.04] pb-4 last:border-0 last:pb-0 ${step.done ? '' : 'opacity-70'}`}
                                    >
                                        <div
                                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.06] bg-[#111827] text-[#00b4d8]"
                                        >
                                            <span className="text-sm font-bold text-white">{i + 1}</span>
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p
                                                className={`text-sm font-semibold ${step.done ? 'text-white' : 'text-white/80'}`}
                                            >
                                                {step.title}
                                            </p>
                                            <p className="mt-1 text-xs leading-relaxed" style={{ color: MUTED }}>
                                                {step.desc}
                                            </p>
                                        </div>
                                        {step.done ? (
                                            <div
                                                className="flex h-8 w-8 shrink-0 items-center justify-center self-center rounded-full"
                                                style={{ backgroundColor: `${GREEN}22`, color: GREEN }}
                                            >
                                                <Check className="h-4 w-4" strokeWidth={3} />
                                            </div>
                                        ) : (
                                            <span className="w-8 shrink-0" />
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>

                    {/* Partners */}
                    <section className="sax-section mx-3 mt-6 mb-4" style={{ animationDelay: '360ms' }}>
                        <h2
                            className="mb-4 text-center text-lg font-bold text-white"
                            style={{ fontFamily: "'Orbitron', sans-serif" }}
                        >
                            Partners
                        </h2>
                        <div className="-mx-1 flex gap-3 overflow-x-auto pb-2 [scrollbar-width:thin]">
                            {Array.from({ length: 8 }).map((_, i) => (
                                <div
                                    key={i}
                                    className="partner-shimmer h-14 w-14 shrink-0 rounded-full border border-white/[0.06]"
                                />
                            ))}
                        </div>
                    </section>
                        </>
                    )}

                    {/* Bottom navigation */}
                    <nav
                        className="fixed bottom-0 left-0 right-0 z-50 flex justify-center border-t border-white/[0.08]"
                        style={{ backgroundColor: BG }}
                    >
                        <div
                            className="relative flex w-full max-w-[430px] items-end justify-between px-2 pb-3 pt-1"
                            style={{ backgroundColor: '#0d1526' }}
                        >
                            {[
                                { id: 'home', Icon: House, label: 'Home' },
                                {
                                    id: 'task',
                                    Icon: Clock,
                                    label: (
                                        <>
                                            Task <span className="text-[10px]">🔥</span>
                                        </>
                                    ),
                                },
                            ].map(({ id, Icon, label }) => (
                                <button
                                    key={id}
                                    type="button"
                                    onClick={() => setActiveTab(id)}
                                    className="flex flex-1 flex-col items-center gap-1 py-1 text-[10px] transition-colors"
                                    style={{ color: activeTab === id ? ACCENT : MUTED }}
                                >
                                    <Icon className="h-5 w-5" strokeWidth={activeTab === id ? 2.5 : 2} />
                                    <span>{label}</span>
                                </button>
                            ))}

                            <div className="relative flex flex-1 flex-col items-center justify-end">
                                <button
                                    type="button"
                                    onClick={() => setActiveTab('mining')}
                                    className="absolute -top-7 flex h-14 w-14 items-center justify-center rounded-full border-4 text-white shadow-lg shadow-[#00b4d8]/30"
                                    style={{
                                        backgroundColor: ACCENT,
                                        borderColor: BG,
                                    }}
                                    aria-label="Mining"
                                >
                                    <Pickaxe className="h-7 w-7" strokeWidth={2.2} />
                                </button>
                                <span
                                    className="mt-8 text-[10px] font-medium"
                                    style={{ color: activeTab === 'mining' ? ACCENT : MUTED }}
                                >
                                    Mining
                                </span>
                            </div>

                            {[
                                { id: 'asset', Icon: Wallet, label: 'Asset' },
                                { id: 'profile', Icon: User, label: 'Profile' },
                            ].map(({ id, Icon, label }) => (
                                <button
                                    key={id}
                                    type="button"
                                    onClick={() => setActiveTab(id)}
                                    className="flex flex-1 flex-col items-center gap-1 py-1 text-[10px] transition-colors"
                                    style={{ color: activeTab === id ? ACCENT : MUTED }}
                                >
                                    <Icon className="h-5 w-5" strokeWidth={activeTab === id ? 2.5 : 2} />
                                    <span>{label}</span>
                                </button>
                            ))}
                        </div>
                    </nav>
                </div>
            </div>
        </>
    );
}
