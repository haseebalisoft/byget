import { useState, useEffect } from 'react';

const BG = '#0a0f1e';
const CARD = '#0d1526';
const ACCENT = '#00b4d8';
const MUTED = '#6b7280';
const PILL_BG = '#1a2235';

const LEADERBOARD_DATA = [
    { rank: 1, username: 'crypto_king', earned: 263.0 },
    { rank: 2, username: 'miner_pro', earned: 198.5 },
    { rank: 3, username: 'bgtwallet', earned: 145.2 },
    { rank: 4, username: 'user_4821', earned: 98.7 },
    { rank: 5, username: 'hashmaster', earned: 76.3 },
];

const UPGRADE_TIERS = [
    { name: 'Bronze', amount: 5, subtitle: 'Upgrade To Bronze And Get +5 USDT' },
    { name: 'Silver', amount: 10, subtitle: 'Upgrade To Silver And Get +10 USDT' },
    { name: 'Gold', amount: 25, subtitle: 'Upgrade To Gold And Get +25 USDT' },
    { name: 'Platinum', amount: 50, subtitle: 'Upgrade To Platinum And Get +50 USDT' },
    { name: 'Diamond', amount: 250, subtitle: 'Upgrade To Diamond And Get +250 USDT' },
];

export default function TaskTab() {
    const [mainView, setMainView] = useState('bonus');
    const [activeSlide, setActiveSlide] = useState(0);
    const [bonusSubTab, setBonusSubTab] = useState('upgrade');
    const [tabFade, setTabFade] = useState(true);

    useEffect(() => {
        const timer = setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % 2);
        }, 4000);
        return () => clearInterval(timer);
    }, []);

    const handleBonusSubTab = (id) => {
        if (id === bonusSubTab) return;
        setTabFade(false);
        setTimeout(() => {
            setBonusSubTab(id);
            setTabFade(true);
        }, 150);
    };

    return (
        <>
            <style>{`
        .task-bonus-panel {
          transition: opacity 150ms ease;
        }
        .task-subtab-panel {
          transition: opacity 150ms ease;
        }
        .task-subtab-panel.is-hidden {
          opacity: 0;
        }
        .task-subtab-panel.is-visible {
          opacity: 1;
        }
      `}</style>

            <div
                className="task-tab-root mx-3 mt-3 flex flex-col gap-4 pb-28 overflow-x-hidden"
                style={{ backgroundColor: BG, color: '#fff' }}
            >
                {/* Top toggle */}
                <div
                    className="flex w-full rounded-[50px] p-1"
                    style={{ backgroundColor: PILL_BG }}
                >
                    <button
                        type="button"
                        onClick={() => setMainView('bonus')}
                        className={`flex-1 rounded-full px-6 py-2 text-sm font-bold transition-all duration-200 ${
                            mainView === 'bonus'
                                ? 'text-white shadow-sm'
                                : 'bg-transparent font-normal text-[#6b7280]'
                        }`}
                        style={
                            mainView === 'bonus'
                                ? { backgroundColor: ACCENT }
                                : { backgroundColor: 'transparent' }
                        }
                    >
                        Bonus Center
                    </button>
                    <button
                        type="button"
                        onClick={() => setMainView('leaderboard')}
                        className={`flex-1 rounded-full px-6 py-2 text-sm transition-all duration-200 ${
                            mainView === 'leaderboard'
                                ? 'font-bold text-white shadow-sm'
                                : 'bg-transparent font-normal text-[#6b7280]'
                        }`}
                        style={
                            mainView === 'leaderboard'
                                ? { backgroundColor: ACCENT }
                                : { backgroundColor: 'transparent' }
                        }
                    >
                        Leaderboard
                    </button>
                </div>

                <div
                    className="task-bonus-panel"
                    style={{
                        opacity: mainView === 'bonus' ? 1 : 0,
                        transition: 'opacity 150ms ease',
                        pointerEvents: mainView === 'bonus' ? 'auto' : 'none',
                        maxHeight: mainView === 'bonus' ? 'none' : 0,
                        overflow: mainView === 'bonus' ? 'visible' : 'hidden',
                    }}
                >
                    {/* Hero carousel */}
                    <div>
                        <div
                            style={{
                                position: 'relative',
                                width: '100%',
                                height: '220px',
                                borderRadius: '16px',
                                overflow: 'hidden',
                                marginBottom: '16px',
                            }}
                        >
                            <div
                                style={{
                                    display: 'flex',
                                    flexWrap: 'nowrap',
                                    width: '200%',
                                    height: '100%',
                                    transition: 'transform 0.4s ease',
                                    transform: activeSlide === 0 ? 'translateX(0%)' : 'translateX(-50%)',
                                }}
                            >
                                {/* Slide 1 */}
                                <div
                                    style={{
                                        flex: '0 0 50%',
                                        width: '50%',
                                        minWidth: 0,
                                        height: '100%',
                                        position: 'relative',
                                        overflow: 'hidden',
                                        boxSizing: 'border-box',
                                        padding: '20px',
                                        background: 'linear-gradient(135deg, #050d1f 0%, #0a1a3a 100%)',
                                        border: '1.5px solid #1a4aaa',
                                        boxShadow: '0 0 20px rgba(0,100,255,0.25)',
                                        borderRadius: '16px',
                                    }}
                                >
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '20px',
                                            top: '20px',
                                            width: '55%',
                                        }}
                                    >
                                        <p
                                            style={{
                                                fontSize: 15,
                                                fontWeight: 900,
                                                color: 'white',
                                                lineHeight: 1.2,
                                                textTransform: 'uppercase',
                                            }}
                                        >
                                            UNLOCK ALL INVITATION LEVELS
                                        </p>
                                        <p
                                            style={{
                                                fontSize: 11,
                                                color: 'rgba(255,255,255,0.8)',
                                                marginTop: 6,
                                            }}
                                        >
                                            Earn Instant Rewards Up To
                                        </p>
                                        <p
                                            style={{
                                                fontSize: 42,
                                                fontWeight: 900,
                                                color: 'white',
                                                textShadow: '0 0 20px #00b4d8, 0 0 40px #0077b6',
                                                lineHeight: 1,
                                                marginTop: 2,
                                            }}
                                        >
                                            $263
                                        </p>
                                        <p
                                            style={{
                                                fontSize: 10,
                                                color: 'rgba(255,255,255,0.65)',
                                                marginTop: 6,
                                                lineHeight: 1.4,
                                            }}
                                        >
                                            Complete each milestone by inviting active miners and collect your bonuses
                                            step by step.
                                        </p>
                                        <p
                                            style={{
                                                fontSize: 10,
                                                color: 'rgba(255,255,255,0.45)',
                                                marginTop: 3,
                                            }}
                                        >
                                            Build Your Network. Unlock Your Rewards.
                                        </p>
                                    </div>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            right: '16px',
                                            top: '50%',
                                            transform: 'translateY(-50%)',
                                            width: '90px',
                                            height: '90px',
                                            borderRadius: '50%',
                                            background: 'radial-gradient(circle at 40% 40%, #1a3a8f, #050d1f)',
                                            border: '2.5px solid #2a5aef',
                                            boxShadow:
                                                '0 0 25px #ff6600, 0 0 50px rgba(255,100,0,0.4), inset 0 0 15px rgba(0,50,255,0.3)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            zIndex: 1,
                                            isolation: 'isolate',
                                        }}
                                    >
                                        <div
                                            aria-hidden
                                            style={{
                                                position: 'absolute',
                                                width: '110px',
                                                height: '110px',
                                                borderRadius: '50%',
                                                background:
                                                    'radial-gradient(circle, rgba(255,100,0,0.5), transparent 70%)',
                                                zIndex: -1,
                                                top: '50%',
                                                right: 10,
                                                transform: 'translateY(-50%)',
                                            }}
                                        />
                                        <span
                                            style={{
                                                position: 'relative',
                                                zIndex: 2,
                                                fontSize: 18,
                                                fontWeight: 900,
                                                color: '#4a9eff',
                                                textShadow: '0 0 8px #00b4d8',
                                            }}
                                        >
                                            BGT
                                        </span>
                                    </div>
                                </div>

                                {/* Slide 2 */}
                                <div
                                    style={{
                                        flex: '0 0 50%',
                                        width: '50%',
                                        minWidth: 0,
                                        height: '100%',
                                        position: 'relative',
                                        overflow: 'hidden',
                                        boxSizing: 'border-box',
                                        padding: '16px 20px',
                                        background:
                                            'radial-gradient(ellipse at top, #1a0a2e 0%, #050510 50%, #0a0520 100%)',
                                        borderRadius: '16px',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        textAlign: 'center',
                                    }}
                                >
                                    {[
                                        { top: '30%', left: '20%', s: 10 },
                                        { top: '50%', left: '40%', s: 8 },
                                        { top: '80%', left: '15%', s: 12 },
                                        { top: '40%', left: '60%', s: 8 },
                                    ].map((d, idx) => (
                                        <div
                                            key={idx}
                                            style={{
                                                position: 'absolute',
                                                top: d.top,
                                                left: d.left,
                                                width: d.s,
                                                height: d.s,
                                                background: '#ff6600',
                                                opacity: 0.6,
                                                borderRadius: '50%',
                                            }}
                                        />
                                    ))}
                                    <h3
                                        style={{
                                            display: 'inline-block',
                                            fontSize: 15,
                                            fontWeight: 900,
                                            textTransform: 'uppercase',
                                            letterSpacing: 0.5,
                                            background: 'linear-gradient(90deg, #f59e0b, #ef4444)',
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent',
                                            backgroundClip: 'text',
                                            color: 'transparent',
                                            marginBottom: 6,
                                            marginTop: 0,
                                        }}
                                    >
                                        NEW INVITATION BONUS IS LIVE
                                    </h3>
                                    <div
                                        style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: 2,
                                        }}
                                    >
                                        <p style={{ fontSize: 13, color: 'white', margin: 0 }}>
                                            1 Invite <span style={{ color: '#00b4d8' }}>→</span>{' '}
                                            <span style={{ fontWeight: 700, color: '#f59e0b' }}>$8</span>
                                        </p>
                                        <p style={{ fontSize: 13, color: 'white', margin: 0 }}>
                                            3 Invites <span style={{ color: '#00b4d8' }}>→</span>{' '}
                                            <span style={{ fontWeight: 700, color: '#f59e0b' }}>$28</span>
                                        </p>
                                        <p style={{ fontSize: 13, color: 'white', margin: 0 }}>
                                            5 Invites <span style={{ color: '#00b4d8' }}>→</span>{' '}
                                            <span style={{ fontWeight: 700, color: '#f59e0b' }}>$53</span>
                                        </p>
                                    </div>
                                    <p
                                        style={{
                                            display: 'inline-block',
                                            fontSize: 58,
                                            fontWeight: 900,
                                            lineHeight: 1,
                                            marginTop: 4,
                                            marginBottom: 6,
                                            background:
                                                'linear-gradient(180deg, #ffffff 0%, #a0c4ff 40%, #4a9eff 100%)',
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent',
                                            backgroundClip: 'text',
                                            color: 'transparent',
                                            filter: 'drop-shadow(0 0 12px rgba(0,120,255,0.7))',
                                        }}
                                    >
                                        $53
                                    </p>
                                    <div
                                        style={{
                                            background: 'rgba(30,20,5,0.8)',
                                            border: '1px solid #f59e0b',
                                            borderRadius: 8,
                                            paddingLeft: 12,
                                            paddingRight: 12,
                                            paddingTop: 6,
                                            paddingBottom: 6,
                                            fontSize: 12,
                                            color: 'white',
                                            width: '90%',
                                            textAlign: 'center',
                                            marginBottom: 4,
                                        }}
                                    >
                                        30 Invites →{' '}
                                        <span style={{ fontWeight: 700, color: '#f59e0b' }}>$263 Total</span>
                                    </div>
                                    <button
                                        type="button"
                                        style={{
                                            width: '90%',
                                            paddingTop: 10,
                                            paddingBottom: 10,
                                            borderRadius: 50,
                                            background: 'transparent',
                                            border: '2px solid #00b4d8',
                                            boxShadow: '0 0 15px rgba(0,180,216,0.35)',
                                            color: 'white',
                                            fontWeight: 700,
                                            fontSize: 13,
                                            letterSpacing: 1.5,
                                            marginTop: 6,
                                        }}
                                    >
                                        START INVITING TODAY
                                    </button>
                                    <p
                                        style={{
                                            fontSize: 11,
                                            color: 'rgba(255,255,255,0.4)',
                                            marginTop: 4,
                                            marginBottom: 0,
                                        }}
                                    >
                                        A smarter way to grow your BayGet team
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div
                            style={{
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                gap: '6px',
                                marginTop: '10px',
                                marginBottom: '4px',
                            }}
                        >
                            {[0, 1].map((i) => (
                                <button
                                    key={i}
                                    type="button"
                                    aria-label={`Slide ${i + 1}`}
                                    onClick={() => setActiveSlide(i)}
                                    style={{
                                        cursor: 'pointer',
                                        border: 'none',
                                        padding: 0,
                                        flexShrink: 0,
                                        lineHeight: 0,
                                        transition: 'all 0.3s ease',
                                        ...(activeSlide === i
                                            ? {
                                                  width: 20,
                                                  height: 6,
                                                  borderRadius: 3,
                                                  background: '#00b4d8',
                                              }
                                            : {
                                                  width: 6,
                                                  height: 6,
                                                  borderRadius: '50%',
                                                  background: 'rgba(255,255,255,0.3)',
                                              }),
                                    }}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Reward stats */}
                    <div
                        className="rounded-2xl border border-white/[0.07] p-4"
                        style={{ backgroundColor: CARD }}
                    >
                        <div className="flex">
                            <div className="flex-1 border-r border-white/10 pr-4">
                                <p className="text-[13px]" style={{ color: MUTED }}>
                                    Today Reward
                                </p>
                                <p className="mt-1 text-[20px] font-bold text-white">0 USDT</p>
                            </div>
                            <div className="flex-1 pl-4">
                                <p className="text-[13px]" style={{ color: MUTED }}>
                                    Total Reward
                                </p>
                                <p className="mt-1 text-[20px] font-bold text-white">0.02 USDT</p>
                            </div>
                        </div>
                        <div className="mt-3 flex gap-3">
                            <button
                                type="button"
                                className="flex-1 rounded-[50px] border border-white/20 py-3 text-[15px] font-semibold text-white transition-colors hover:border-white/40"
                                style={{ background: 'transparent' }}
                            >
                                Collect
                            </button>
                            <button
                                type="button"
                                className="flex-1 rounded-[50px] py-3 text-[15px] font-semibold text-white"
                                style={{
                                    backgroundColor: ACCENT,
                                    boxShadow: '0 4px 15px rgba(0,180,216,0.3)',
                                }}
                            >
                                Reward Details
                            </button>
                        </div>
                    </div>

                    {/* Bonus sub-tabs */}
                    <div className="flex justify-between px-2">
                        {[
                            { id: 'upgrade', label: 'Upgrade Bonus' },
                            { id: 'daily', label: 'Daily Bonus 🔥' },
                            { id: 'activity', label: 'Activity Bonus' },
                        ].map(({ id, label }) => (
                            <button
                                key={id}
                                type="button"
                                onClick={() => handleBonusSubTab(id)}
                                className="pb-2 text-center"
                            >
                                <span className="relative inline-block">
                                    <span
                                        className={
                                            bonusSubTab === id
                                                ? 'text-[15px] font-bold text-white'
                                                : 'text-[14px] font-normal text-[#6b7280]'
                                        }
                                    >
                                        {label}
                                    </span>
                                    {bonusSubTab === id && (
                                        <span
                                            className="absolute -bottom-2 left-0 right-0 mx-auto w-full bg-[#00b4d8]"
                                            style={{ height: '2px' }}
                                        />
                                    )}
                                </span>
                            </button>
                        ))}
                    </div>

                    <div
                        className={`task-subtab-panel ${tabFade ? 'is-visible' : 'is-hidden'}`}
                        style={{ minHeight: '120px' }}
                    >
                        {bonusSubTab === 'upgrade' && (
                            <div>
                                {UPGRADE_TIERS.map((tier) => (
                                    <div
                                        key={tier.name}
                                        className="mb-3 rounded-2xl border border-white/[0.06] p-4"
                                        style={{ backgroundColor: CARD }}
                                    >
                                        <div className="flex gap-4">
                                            <div
                                                className="relative flex h-[70px] w-[60px] shrink-0 flex-col items-center justify-center overflow-visible rounded-[10px] border-2 border-[#00b4d8]"
                                                style={{
                                                    background: 'transparent',
                                                    boxShadow:
                                                        '0 0 12px rgba(0,180,216,0.3), inset 0 0 8px rgba(0,180,216,0.1)',
                                                }}
                                            >
                                                <span
                                                    className="absolute left-[-5px] top-1/2 h-[10px] w-[10px] -translate-y-1/2 rounded-full"
                                                    style={{ backgroundColor: BG }}
                                                />
                                                <span
                                                    className="absolute right-[-5px] top-1/2 h-[10px] w-[10px] -translate-y-1/2 rounded-full"
                                                    style={{ backgroundColor: BG }}
                                                />
                                                <div
                                                    className="flex w-full flex-col items-center pt-1"
                                                    style={{ height: '60%' }}
                                                >
                                                    <span className="text-[22px] font-black text-[#00b4d8]">
                                                        {tier.amount}
                                                    </span>
                                                    <span className="text-[9px] tracking-wide text-[#00b4d8]">
                                                        USDT
                                                    </span>
                                                </div>
                                                <div
                                                    className="absolute left-2 right-2 top-[60%] border-t border-dashed border-[#00b4d8]/30"
                                                />
                                                <span className="absolute bottom-1.5 text-[9px] text-[#00b4d8]/70">
                                                    Bonus
                                                </span>
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <p className="text-[18px] font-bold text-white">
                                                    Upgrade To {tier.name}
                                                </p>
                                                <p className="mt-1 text-[12px] text-[#6b7280]">{tier.subtitle}</p>
                                                <div className="mt-3 h-[4px] w-full rounded bg-[#1a2235]">
                                                    <div
                                                        className="h-[4px] rounded bg-[#00b4d8] transition-[width] duration-500 ease-out"
                                                        style={{ width: '0%' }}
                                                    />
                                                </div>
                                                <div className="mt-2 flex items-center justify-between">
                                                    <span className="text-[14px] font-semibold text-[#00b4d8]">
                                                        0 USDT
                                                    </span>
                                                    <button
                                                        type="button"
                                                        className="rounded-lg border border-white/15 bg-white/[0.07] px-3 py-1.5 text-[11px] uppercase tracking-wide text-white/50"
                                                    >
                                                        CLAIM BONUS
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {bonusSubTab === 'daily' && (
                            <div
                                className="flex flex-col items-center rounded-2xl p-6 text-center"
                                style={{ backgroundColor: CARD }}
                            >
                                <span className="text-[40px] leading-none">🔥</span>
                                <p className="mt-3 font-bold text-white">Check In Daily</p>
                                <p className="mt-2 text-[13px] text-[#6b7280]">
                                    Come back every day to claim your daily USDT bonus
                                </p>
                                <button
                                    type="button"
                                    className="mt-4 w-full max-w-xs rounded-[50px] py-3 text-[15px] font-semibold text-white"
                                    style={{
                                        backgroundColor: ACCENT,
                                        boxShadow: '0 4px 15px rgba(0,180,216,0.3)',
                                    }}
                                >
                                    Check In Now
                                </button>
                            </div>
                        )}

                        {bonusSubTab === 'activity' && (
                            <div
                                className="flex flex-col items-center rounded-2xl p-6 text-center"
                                style={{ backgroundColor: CARD }}
                            >
                                <span className="text-[40px] leading-none">⚡</span>
                                <p className="mt-3 font-bold text-white">Activity Rewards</p>
                                <p className="mt-2 text-[13px] text-[#6b7280]">
                                    Complete tasks to earn activity bonuses
                                </p>
                                <button
                                    type="button"
                                    className="mt-4 w-full max-w-xs rounded-[50px] py-3 text-[15px] font-semibold text-white"
                                    style={{
                                        backgroundColor: ACCENT,
                                        boxShadow: '0 4px 15px rgba(0,180,216,0.3)',
                                    }}
                                >
                                    View Tasks
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                <div
                    className="task-bonus-panel"
                    style={{
                        opacity: mainView === 'leaderboard' ? 1 : 0,
                        transition: 'opacity 150ms ease',
                        pointerEvents: mainView === 'leaderboard' ? 'auto' : 'none',
                        maxHeight: mainView === 'leaderboard' ? 'none' : 0,
                        overflow: mainView === 'leaderboard' ? 'visible' : 'hidden',
                    }}
                >
                    <h2 className="text-[18px] font-bold text-white">🏆 Top Miners</h2>
                    <ul className="mt-3 space-y-2">
                        {LEADERBOARD_DATA.map((row) => {
                            const badgeBg =
                                row.rank === 1
                                    ? '#f59e0b'
                                    : row.rank === 2
                                      ? '#9ca3af'
                                      : row.rank === 3
                                        ? '#b45309'
                                        : PILL_BG;
                            const badgeText = row.rank >= 4 ? '#6b7280' : '#fff';
                            const crown =
                                row.rank === 1 ? '👑' : row.rank === 2 ? '🥈' : row.rank === 3 ? '🥉' : null;
                            return (
                                <li
                                    key={row.rank}
                                    className="flex items-center rounded-xl p-3"
                                    style={{ backgroundColor: CARD }}
                                >
                                    <div className="relative flex w-10 shrink-0 justify-center">
                                        {crown && (
                                            <span className="absolute -top-4 left-1/2 z-[1] -translate-x-1/2 text-[16px]">
                                                {crown}
                                            </span>
                                        )}
                                        <div
                                            className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold"
                                            style={{ backgroundColor: badgeBg, color: badgeText }}
                                        >
                                            {row.rank}
                                        </div>
                                    </div>
                                    <span className="ml-3 flex-1 text-[14px] font-medium text-white">
                                        {row.username}
                                    </span>
                                    <div className="text-right">
                                        <span className="text-[14px] font-bold text-[#00b4d8]">
                                            {row.earned.toFixed(2)}
                                        </span>
                                        <span className="text-[11px] text-[#6b7280]"> USDT</span>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>
        </>
    );
}
