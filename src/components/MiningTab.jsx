import { useState, useEffect } from 'react';
import {
    Asterisk,
    BarChart2,
    TrendingUp,
    Server,
    HelpCircle,
    ArrowLeft,
    ChevronDown,
    Package,
    Crown,
    Zap,
    Cpu,
    DollarSign,
    Check,
} from 'lucide-react';

const PAGE_BG = '#0a0f1e';
const CARD = '#0d1526';
const ACCENT = '#00b4d8';
const MUTED = '#6b7280';

function BottomSheetPicker({ visible, title, options, selected, onSelect, onConfirm, onCancel }) {
    if (!visible) return null;
    return (
        <div
            style={{
                position: 'fixed',
                inset: 0,
                zIndex: 1000,
            }}
        >
            <button
                type="button"
                onClick={onCancel}
                style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(0,0,0,0.5)',
                    border: 'none',
                    cursor: 'pointer',
                }}
            />
            <div
                style={{
                    position: 'fixed',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: 'white',
                    borderRadius: '20px 20px 0 0',
                    transform: 'translateY(0)',
                    transition: 'transform 0.3s ease',
                    maxHeight: '70vh',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                }}
            >
                <div
                    style={{
                        paddingLeft: 16,
                        paddingRight: 16,
                        paddingTop: 16,
                        paddingBottom: 16,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                    }}
                >
                    <button
                        type="button"
                        onClick={onCancel}
                        style={{ color: '#9ca3af', fontSize: 15, background: 'none', border: 'none', cursor: 'pointer' }}
                    >
                        Cancel
                    </button>
                    <span style={{ color: 'black', fontSize: 16, fontWeight: 700 }}>{title}</span>
                    <button
                        type="button"
                        onClick={onConfirm}
                        style={{
                            color: ACCENT,
                            fontSize: 15,
                            fontWeight: 600,
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                        }}
                    >
                        Confirm
                    </button>
                </div>
                <div style={{ height: 1, background: '#f0f0f0' }} />
                <div style={{ overflowY: 'auto', paddingTop: 8, paddingBottom: 8 }}>
                    {options.map((opt, i) => (
                        <div key={opt.value}>
                            <button
                                type="button"
                                onClick={() => onSelect(opt.value)}
                                style={{
                                    width: '100%',
                                    paddingTop: 12,
                                    paddingBottom: 12,
                                    textAlign: 'center',
                                    fontSize: 16,
                                    fontWeight: selected === opt.value ? 700 : 400,
                                    color: selected === opt.value ? 'black' : '#9ca3af',
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                }}
                            >
                                {opt.small ? (
                                    <span style={{ fontSize: 13, color: '#9ca3af' }}>{opt.label}</span>
                                ) : (
                                    opt.label
                                )}
                            </button>
                            {i < options.length - 1 && <div style={{ height: 1, background: '#f5f5f5' }} />}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

function EmptyStateInbox() {
    return (
        <div className="flex flex-col items-center" style={{ marginTop: 64 }}>
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none" aria-hidden>
                <rect x="18" y="38" width="44" height="28" rx="3" stroke="#4a5568" strokeWidth="1.5" />
                <path d="M24 38V34h32v4" stroke="#4a5568" strokeWidth="1.5" />
                <path d="M28 28l6-8M40 24l4-10M52 30l-4-8" stroke={ACCENT} strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="22" cy="22" r="1.5" fill={ACCENT} opacity="0.8" />
                <circle cx="58" cy="20" r="1.5" fill={ACCENT} opacity="0.6" />
                <circle cx="64" cy="32" r="1" fill={ACCENT} opacity="0.5" />
            </svg>
            <p style={{ fontSize: 15, color: MUTED, marginTop: 16, textAlign: 'center' }}>No Information Yet</p>
        </div>
    );
}

function SelectField({ label, onOpen }) {
    return (
        <button
            type="button"
            onClick={onOpen}
            className="relative flex flex-1 items-center justify-between text-left"
            style={{
                background: CARD,
                border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: 10,
                paddingLeft: 12,
                paddingRight: 36,
                paddingTop: 12,
                paddingBottom: 12,
                color: 'white',
                fontSize: 14,
            }}
        >
            <span className="truncate">{label}</span>
            <ChevronDown
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2"
                style={{ color: MUTED }}
            />
        </button>
    );
}

export default function MiningTab() {
    const [screen, setScreen] = useState('main');
    const [showDeviceModal, setShowDeviceModal] = useState(false);
    const [showTutorialModal, setShowTutorialModal] = useState(false);

    const [stakeStatus, setStakeStatus] = useState('All Status');
    const [stakeTime, setStakeTime] = useState('Select Time');
    const [incomeType, setIncomeType] = useState('All Income Types');
    const [earningsTime, setEarningsTime] = useState('Select Time');
    const [earningsSubTab, setEarningsSubTab] = useState('income');

    const [sheet, setSheet] = useState(null);
    const [sheetTemp, setSheetTemp] = useState('');

    useEffect(() => {
        if (sheet === 'status') setSheetTemp(stakeStatus);
        if (sheet === 'time') setSheetTemp(stakeTime);
        if (sheet === 'time-earnings') setSheetTemp(earningsTime);
        if (sheet === 'income-type') setSheetTemp(incomeType);
    }, [sheet, stakeStatus, stakeTime, earningsTime, incomeType]);

    const statusOptions = [
        { value: 'All Status', label: 'all', small: true },
        { value: 'Stake in progress', label: 'Stake in progress' },
        { value: 'redeemable', label: 'redeemable' },
        { value: 'Redeemed', label: 'Redeemed' },
        { value: 'Cancelled', label: 'Cancelled' },
    ];

    const timeOptions = [
        { value: 'Today', label: 'Today' },
        { value: 'This Week', label: 'This Week' },
        { value: 'This Month', label: 'This Month' },
        { value: 'All Time', label: 'All Time' },
    ];

    const incomeTypeOptions = [
        { value: 'All Income Types', label: 'all', small: true },
        { value: 'Mining reward', label: 'Mining reward' },
        { value: 'Team Benefits', label: 'Team Benefits' },
    ];

    const closeSheet = () => setSheet(null);

    const confirmSheet = () => {
        if (sheet === 'status') setStakeStatus(sheetTemp);
        if (sheet === 'time') setStakeTime(sheetTemp);
        if (sheet === 'time-earnings') setEarningsTime(sheetTemp);
        if (sheet === 'income-type') setIncomeType(sheetTemp);
        closeSheet();
    };

    const subScreenActive = screen === 'stake-record' || screen === 'my-earnings';

    return (
        <>
            <style>{`
        @keyframes orbGlow {
          0%, 100% { box-shadow: 0 0 20px rgba(0,180,216,0.3), 0 0 40px rgba(0,100,180,0.15); }
          50% { box-shadow: 0 0 50px rgba(0,180,216,0.6), 0 0 100px rgba(0,100,200,0.3); }
        }
        @keyframes orbPulse {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.15); opacity: 1; }
        }
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        @keyframes tutorialPop {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        @keyframes slideUpDevice {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        @keyframes shimmerBar {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .mining-sub-screen {
          animation: slideInRight 0.3s ease forwards;
        }
      `}</style>

            {/* MAIN */}
            {screen === 'main' && (
                <div
                    className="min-h-[calc(100vh-120px)] pb-28"
                    style={{
                        background: 'linear-gradient(180deg, #0a2a4a 0%, #0a0f1e 40%)',
                    }}
                >
                    <div
                        className="px-4 pt-2 pb-3 text-center"
                        style={{
                            background: 'linear-gradient(180deg, rgba(0,180,216,0.12) 0%, transparent 100%)',
                        }}
                    >
                        <h1 style={{ fontSize: 18, fontWeight: 600, color: 'white' }}>Mining</h1>
                    </div>

                    <div className="flex items-center gap-[10px] px-4 pt-4">
                        <div
                            className="flex shrink-0 items-center justify-center"
                            style={{
                                width: 40,
                                height: 40,
                                borderRadius: '50%',
                                background: 'radial-gradient(circle, #2a3a5a, #1a2535)',
                                border: '1.5px solid rgba(255,255,255,0.2)',
                            }}
                        >
                            <Asterisk className="h-5 w-5" style={{ color: '#8899aa' }} strokeWidth={2} />
                        </div>
                        <span style={{ fontSize: 20, fontWeight: 700, color: 'white' }}>Base</span>
                    </div>

                    <div
                        className="mt-3 grid max-w-full px-4"
                        style={{ gridTemplateColumns: '1fr 1fr', gap: 10 }}
                    >
                        {[
                            {
                                label: 'Account Balance',
                                usdt: true,
                                val: '0.02',
                            },
                            {
                                label: 'Total Stake Amount',
                                usdt: true,
                                val: '0',
                            },
                            {
                                label: 'Total Profit',
                                bgt: true,
                                val: '0',
                            },
                            {
                                label: 'Today Profit',
                                bgt: true,
                                val: '0',
                            },
                        ].map((c) => (
                            <div
                                key={c.label}
                                style={{
                                    background: 'rgba(0,0,0,0.35)',
                                    border: '1px solid rgba(255,255,255,0.08)',
                                    borderRadius: 12,
                                    padding: 14,
                                }}
                            >
                                <p style={{ fontSize: 12, color: '#8899aa' }}>{c.label}</p>
                                <div className="mt-1 flex items-center gap-1.5">
                                    {c.usdt && <span style={{ fontSize: 16 }}>🟢</span>}
                                    {c.bgt && (
                                        <Asterisk className="h-3.5 w-3.5 shrink-0" style={{ color: ACCENT }} strokeWidth={2.5} />
                                    )}
                                    <span style={{ fontSize: 22, fontWeight: 700, color: 'white' }}>{c.val}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-4 flex justify-between px-4">
                        {[
                            {
                                Icon: BarChart2,
                                lab: 'Stake Record',
                                onClick: () => setScreen('stake-record'),
                            },
                            { Icon: TrendingUp, lab: 'Profit', onClick: () => setScreen('my-earnings') },
                            { Icon: Server, lab: 'Equipment', onClick: () => setShowDeviceModal(true) },
                            { Icon: HelpCircle, lab: 'Tutorial', onClick: () => setShowTutorialModal(true) },
                        ].map(({ Icon, lab, onClick }) => (
                            <button
                                key={lab}
                                type="button"
                                onClick={onClick}
                                className="flex flex-col items-center gap-1.5"
                                style={{ gap: 6 }}
                            >
                                <div
                                    className="flex items-center justify-center"
                                    style={{
                                        width: 56,
                                        height: 56,
                                        borderRadius: '50%',
                                        background: '#0d1f3a',
                                        border: '1px solid rgba(255,255,255,0.1)',
                                    }}
                                >
                                    <Icon className="h-6 w-6" style={{ color: '#4a9eff' }} strokeWidth={2} />
                                </div>
                                <span
                                    style={{
                                        fontSize: 12,
                                        color: 'rgba(255,255,255,0.7)',
                                        textAlign: 'center',
                                        maxWidth: 72,
                                    }}
                                >
                                    {lab}
                                </span>
                            </button>
                        ))}
                    </div>

                    <div className="relative mx-auto mt-6 mb-6 flex justify-center" style={{ minHeight: 180 }}>
                        <div
                            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                            style={{
                                width: 180,
                                height: 180,
                                borderRadius: '50%',
                                background: 'radial-gradient(circle, rgba(0,180,216,0.15), transparent 70%)',
                                animation: 'orbPulse 3s ease-in-out infinite',
                            }}
                        />
                        <div
                            className="relative flex items-center justify-center overflow-hidden"
                            style={{
                                width: 150,
                                height: 150,
                                borderRadius: '43% 57% 61% 39% / 54% 48% 52% 46%',
                                margin: '0 auto',
                                background: 'radial-gradient(circle at 35% 35%, #1a3050, #050d1e)',
                                border: '2px solid rgba(0,180,216,0.4)',
                                boxShadow: '0 0 30px rgba(0,180,216,0.3), 0 0 60px rgba(0,100,180,0.2)',
                                animation: 'orbGlow 3s ease-in-out infinite',
                            }}
                        >
                            <svg width="56" height="56" viewBox="0 0 24 24" aria-hidden>
                                <defs>
                                    <linearGradient id="lightningGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                                        <stop offset="0%" stopColor="#a0d8ff" />
                                        <stop offset="100%" stopColor="#00b4d8" />
                                    </linearGradient>
                                </defs>
                                <path
                                    fill="url(#lightningGrad)"
                                    style={{ filter: 'drop-shadow(0 0 8px #00b4d8)' }}
                                    d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"
                                />
                            </svg>
                        </div>
                    </div>

                    <div className="px-4 pb-4">
                        <div
                            className="w-full py-4 text-center"
                            style={{
                                borderRadius: 50,
                                background: 'linear-gradient(135deg, #1a2535, #0d1525)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                cursor: 'not-allowed',
                                opacity: 0.95,
                            }}
                        >
                            <span style={{ fontSize: 17, fontWeight: 700, color: 'white' }}>Locked</span>
                        </div>
                    </div>
                </div>
            )}

            {/* SUB-SCREENS — fixed overlay above bottom nav */}
            {subScreenActive && (
                <div
                    className="mining-sub-screen fixed inset-0 overflow-y-auto"
                    style={{
                        zIndex: 60,
                        background: PAGE_BG,
                    }}
                >
                    {screen === 'stake-record' && (
                        <StakeRecordView
                            stakeStatus={stakeStatus}
                            stakeTime={stakeTime}
                            onBack={() => setScreen('main')}
                            onOpenStatus={() => setSheet('status')}
                            onOpenTime={() => setSheet('time')}
                        />
                    )}
                    {screen === 'my-earnings' && (
                        <MyEarningsView
                            earningsSubTab={earningsSubTab}
                            setEarningsSubTab={setEarningsSubTab}
                            incomeType={incomeType}
                            earningsTime={earningsTime}
                            onBack={() => setScreen('main')}
                            onOpenIncomeType={() => setSheet('income-type')}
                            onOpenTime={() => setSheet('time-earnings')}
                        />
                    )}
                </div>
            )}

            {showDeviceModal && (
                <DeviceModalSheet onClose={() => setShowDeviceModal(false)} />
            )}

            {showTutorialModal && (
                <TutorialModalCard onClose={() => setShowTutorialModal(false)} />
            )}

            <BottomSheetPicker
                visible={sheet === 'status'}
                title="Select type"
                options={statusOptions}
                selected={sheetTemp}
                onSelect={setSheetTemp}
                onConfirm={confirmSheet}
                onCancel={closeSheet}
            />
            <BottomSheetPicker
                visible={sheet === 'time'}
                title="Select type"
                options={timeOptions.map((t) => ({ value: t.value, label: t.label }))}
                selected={sheetTemp}
                onSelect={setSheetTemp}
                onConfirm={confirmSheet}
                onCancel={closeSheet}
            />
            <BottomSheetPicker
                visible={sheet === 'time-earnings'}
                title="Select type"
                options={timeOptions.map((t) => ({ value: t.value, label: t.label }))}
                selected={sheetTemp}
                onSelect={setSheetTemp}
                onConfirm={confirmSheet}
                onCancel={closeSheet}
            />
            <BottomSheetPicker
                visible={sheet === 'income-type'}
                title="Select type"
                options={incomeTypeOptions}
                selected={sheetTemp}
                onSelect={setSheetTemp}
                onConfirm={confirmSheet}
                onCancel={closeSheet}
            />
        </>
    );
}

function StakeRecordView({ stakeStatus, stakeTime, onBack, onOpenStatus, onOpenTime }) {
    return (
        <div style={{ minHeight: '100%', paddingBottom: 24 }}>
            <div className="relative flex items-center justify-center px-4 py-3">
                <button
                    type="button"
                    onClick={onBack}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-1"
                    style={{ color: 'white' }}
                    aria-label="Back"
                >
                    <ArrowLeft className="h-6 w-6" />
                </button>
                <h2 style={{ fontSize: 18, fontWeight: 700, color: 'white' }}>Stake Record</h2>
            </div>

            <div
                className="mx-4 mt-4 p-4"
                style={{
                    background: CARD,
                    border: '1px solid rgba(0,180,216,0.2)',
                    borderRadius: 16,
                    boxShadow: '0 0 20px rgba(0,180,216,0.05)',
                }}
            >
                <div className="grid" style={{ gap: 8, gridTemplateColumns: '1fr 1fr' }}>
                    {[
                        ['Total Stake Amount', '0 USDT'],
                        ['Stake In Progress', '0 USDT'],
                        ['Redeemable', '0 USDT'],
                        ['Redeemed', '0 USDT'],
                    ].map(([lab, val]) => (
                        <div
                            key={lab}
                            style={{
                                background: 'rgba(0,0,0,0.3)',
                                borderRadius: 10,
                                padding: 12,
                            }}
                        >
                            <p style={{ fontSize: 12, color: MUTED }}>{lab}</p>
                            <p className="mt-1" style={{ fontSize: 16, fontWeight: 700, color: 'white' }}>
                                {val}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            <p className="mx-4 mt-5 mb-3" style={{ fontSize: 15, fontWeight: 600, color: 'white' }}>
                Stake Record
            </p>
            <div className="mx-4 flex gap-3">
                <SelectField label={stakeStatus} onOpen={onOpenStatus} />
                <SelectField label={stakeTime} onOpen={onOpenTime} />
            </div>

            <EmptyStateInbox />
        </div>
    );
}

function MyEarningsView({
    earningsSubTab,
    setEarningsSubTab,
    incomeType,
    earningsTime,
    onBack,
    onOpenIncomeType,
    onOpenTime,
}) {
    const stat = (label, dotted) => (
        <div>
            <p
                style={{
                    fontSize: 12,
                    color: MUTED,
                    textDecoration: dotted ? 'underline dotted' : 'none',
                }}
            >
                {label}
            </p>
            <p className="mt-1" style={{ fontSize: 16, fontWeight: 700, color: 'white' }}>
                0
            </p>
        </div>
    );

    return (
        <div style={{ minHeight: '100%', paddingBottom: 24 }}>
            <div className="relative flex items-center justify-center px-4 py-3">
                <button
                    type="button"
                    onClick={onBack}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-1"
                    style={{ color: 'white' }}
                    aria-label="Back"
                >
                    <ArrowLeft className="h-6 w-6" />
                </button>
                <h2 style={{ fontSize: 18, fontWeight: 700, color: 'white' }}>My Earnings</h2>
            </div>

            <div
                className="mx-4 mt-4 p-4"
                style={{
                    background: CARD,
                    border: '1px solid rgba(0,180,216,0.15)',
                    borderRadius: 16,
                }}
            >
                <div className="flex items-start justify-between">
                    <div>
                        <p style={{ fontSize: 12, color: MUTED }}>Profits</p>
                        <p className="mt-1" style={{ fontSize: 20, fontWeight: 700, color: 'white' }}>
                            0 BGT
                        </p>
                    </div>
                    <button
                        type="button"
                        style={{
                            background: 'transparent',
                            border: '1.5px solid #00b4d8',
                            color: ACCENT,
                            fontSize: 14,
                            fontWeight: 600,
                            borderRadius: 10,
                            paddingLeft: 16,
                            paddingRight: 16,
                            paddingTop: 8,
                            paddingBottom: 8,
                        }}
                    >
                        Claim
                    </button>
                </div>

                <div className="mt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: 12 }}>
                    <div className="grid grid-cols-2 gap-y-3" style={{ gap: '12px 16px' }}>
                        {stat('Total Profit', true)}
                        {stat('Total Mining Profit', false)}
                    </div>
                </div>
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: 12, marginTop: 12 }}>
                    <div className="grid grid-cols-2 gap-y-3">
                        {stat('Total Team Profit', false)}
                        {stat('Today Total Profit', false)}
                    </div>
                </div>
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: 12, marginTop: 12 }}>
                    <div className="grid grid-cols-2 gap-y-3">
                        {stat('Today Mining Profit', false)}
                        {stat('Today Team Profit', false)}
                    </div>
                </div>
            </div>

            <div className="mx-4 mt-5 flex" style={{ gap: 24 }}>
                <button
                    type="button"
                    onClick={() => setEarningsSubTab('income')}
                    style={{
                        fontWeight: earningsSubTab === 'income' ? 700 : 400,
                        color: earningsSubTab === 'income' ? 'white' : MUTED,
                        background: 'none',
                        border: 'none',
                        borderBottom: earningsSubTab === 'income' ? `2px solid ${ACCENT}` : '2px solid transparent',
                        paddingBottom: 4,
                        cursor: 'pointer',
                    }}
                >
                    Income Record
                </button>
                <button
                    type="button"
                    onClick={() => setEarningsSubTab('extract')}
                    style={{
                        fontWeight: earningsSubTab === 'extract' ? 700 : 400,
                        color: earningsSubTab === 'extract' ? 'white' : MUTED,
                        background: 'none',
                        border: 'none',
                        borderBottom: earningsSubTab === 'extract' ? `2px solid ${ACCENT}` : '2px solid transparent',
                        paddingBottom: 4,
                        cursor: 'pointer',
                    }}
                >
                    Extract Records
                </button>
            </div>

            <div className="mx-4 mt-3 flex gap-3">
                <SelectField label={incomeType} onOpen={onOpenIncomeType} />
                <SelectField label={earningsTime} onOpen={onOpenTime} />
            </div>

            <EmptyStateInbox />
        </div>
    );
}

function DeviceModalSheet({ onClose }) {
    return (
        <div
            className="fixed inset-0 flex flex-col justify-end"
            style={{ zIndex: 70 }}
        >
            <button
                type="button"
                aria-label="Close overlay"
                onClick={onClose}
                className="absolute inset-0"
                style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)', border: 'none' }}
            />
            <div
                className="relative z-[1] max-h-[90vh] overflow-y-auto"
                style={{
                    background: CARD,
                    borderRadius: '24px 24px 0 0',
                    paddingLeft: 20,
                    paddingRight: 20,
                    paddingTop: 24,
                    paddingBottom: 24,
                    animation: 'slideUpDevice 0.3s ease forwards',
                }}
            >
                <div className="flex items-start justify-between">
                    <h3 style={{ fontSize: 18, fontWeight: 700, color: 'white' }}>My device</h3>
                    <button
                        type="button"
                        onClick={onClose}
                        style={{
                            color: 'white',
                            fontSize: 20,
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            lineHeight: 1,
                        }}
                    >
                        ✕
                    </button>
                </div>

                <div className="mx-auto mt-3 mb-4 flex justify-center">
                    <div
                        className="relative"
                        style={{
                            width: 120,
                            height: 80,
                            backgroundColor: '#1a3060',
                            borderRadius: 8,
                            border: '2px solid #4a6aaa',
                            boxShadow: '0 0 15px rgba(0,100,200,0.3)',
                            backgroundImage: `
                              repeating-linear-gradient(0deg, transparent, transparent 7px, rgba(74,106,170,0.35) 7px, rgba(74,106,170,0.35) 8px),
                              repeating-linear-gradient(90deg, transparent, transparent 7px, rgba(74,106,170,0.35) 7px, rgba(74,106,170,0.35) 8px)
                            `,
                        }}
                    >
                        <div
                            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                            style={{
                                width: 12,
                                height: 12,
                                borderRadius: '50%',
                                background: '#ffffff',
                                boxShadow: '0 0 10px white',
                            }}
                        />
                        <span
                            className="absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2"
                            style={{ borderColor: ACCENT }}
                        />
                        <span
                            className="absolute right-0 top-0 h-3 w-3 border-r-2 border-t-2"
                            style={{ borderColor: ACCENT }}
                        />
                        <span
                            className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2"
                            style={{ borderColor: ACCENT }}
                        />
                        <span
                            className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2"
                            style={{ borderColor: ACCENT }}
                        />
                    </div>
                </div>

                <div
                    style={{
                        background: 'rgba(0,0,0,0.3)',
                        borderRadius: 12,
                        padding: 16,
                        marginTop: 8,
                    }}
                >
                    {[
                        ['Node ID', 'mpgI5l1S98'],
                        ['Model code', '—'],
                        ['Basic computing power', '2008'],
                    ].map(([k, v]) => (
                        <div
                            key={k}
                            className="flex justify-between py-2"
                            style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
                        >
                            <span style={{ color: MUTED, fontSize: 13 }}>{k}</span>
                            <span style={{ color: 'white', fontSize: 13 }}>{v}</span>
                        </div>
                    ))}
                </div>

                <div
                    className="mt-3"
                    style={{
                        background: 'rgba(0,0,0,0.3)',
                        borderRadius: 12,
                        padding: 16,
                    }}
                >
                    {[
                        ['Device ID', '5ae688e1-db4c-4d6c-a60d-baf1b0c2bb88', true],
                        ['Device name', '—', false],
                        ['operating system', 'AndroidOS10', false],
                        ['Add time', '2026-03-23 21:57:24', false],
                    ].map(([k, v, small]) => (
                        <div
                            key={k}
                            className="flex justify-between gap-2 py-2"
                            style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
                        >
                            <span style={{ color: MUTED, fontSize: 13 }}>{k}</span>
                            <span
                                className="truncate text-right"
                                style={{
                                    color: 'white',
                                    fontSize: small ? 11 : 12,
                                }}
                            >
                                {v}
                            </span>
                        </div>
                    ))}
                </div>

                <button
                    type="button"
                    onClick={onClose}
                    className="mt-5 w-full py-4 text-center font-bold text-white"
                    style={{
                        background: ACCENT,
                        borderRadius: 50,
                        fontSize: 16,
                        border: 'none',
                        cursor: 'pointer',
                    }}
                >
                    Close
                </button>
            </div>
        </div>
    );
}

function TutorialModalCard({ onClose }) {
    const steps = [
        {
            Icon: Package,
            title: 'Bind device',
            done: true,
            desc: "After successful login, bind the device from the personal center 'My Device' or the pop-up binding device pop-up window",
        },
        {
            Icon: Crown,
            title: 'Become a member',
            done: false,
            desc: 'Only members with level VIP1 or above can mine',
        },
        {
            Icon: Zap,
            title: 'Stake',
            done: false,
            desc: 'You need to Stake before you can run computing power package mining.',
        },
        {
            Icon: Cpu,
            title: 'Run GPU computing power package',
            done: false,
            desc: 'Run the computing power package to start mining',
        },
        {
            Icon: DollarSign,
            title: 'Distribute income',
            done: false,
            desc: 'After the operation of the computing power package is completed, the mining proceeds will be distributed to the wallet to be claimed.',
        },
    ];

    return (
        <div
            className="fixed inset-0 z-[70] flex items-center justify-center px-4"
            style={{
                background: 'rgba(0,0,0,0.6)',
                backdropFilter: 'blur(4px)',
            }}
        >
            <button
                type="button"
                aria-label="Close"
                onClick={onClose}
                className="absolute inset-0"
                style={{ border: 'none', cursor: 'pointer' }}
            />
            <div
                className="relative z-[1] w-full max-w-[400px] overflow-y-auto rounded-[20px] p-5"
                style={{
                    background: CARD,
                    maxHeight: '85vh',
                    animation: 'tutorialPop 0.25s ease forwards',
                }}
            >
                <div className="flex items-start justify-between">
                    <h3 style={{ fontSize: 20, fontWeight: 700, color: 'white' }}>Tutorial</h3>
                    <button
                        type="button"
                        onClick={onClose}
                        style={{
                            color: 'white',
                            fontSize: 20,
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                        }}
                    >
                        ✕
                    </button>
                </div>
                <p className="mt-4" style={{ fontSize: 15, fontWeight: 600, color: 'white' }}>
                    Your progress
                </p>
                <p className="mt-1" style={{ fontSize: 13, color: MUTED }}>
                    Complete the following tasks to start your journey to wealth
                </p>

                <div className="mt-3 flex items-center gap-2">
                    <div
                        className="min-w-0 flex-1 overflow-hidden rounded"
                        style={{ background: '#1a2535', height: 8, borderRadius: 4 }}
                    >
                        <div
                            className="h-full rounded"
                            style={{
                                width: '20%',
                                background: ACCENT,
                                borderRadius: 4,
                                backgroundImage:
                                    'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.35) 50%, transparent 100%)',
                                backgroundSize: '200% 100%',
                                animation: 'shimmerBar 2s linear infinite',
                            }}
                        />
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 600, color: ACCENT, flexShrink: 0 }}>20 %</span>
                </div>

                <ul className="mt-4">
                    {steps.map((s) => (
                        <li
                            key={s.title}
                            className="flex py-4"
                            style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
                        >
                            <div
                                className="flex shrink-0 items-center justify-center"
                                style={{
                                    width: 36,
                                    height: 36,
                                    borderRadius: '50%',
                                    background: 'rgba(0,100,200,0.15)',
                                    border: '1.5px solid rgba(0,150,220,0.4)',
                                }}
                            >
                                <s.Icon className="h-[18px] w-[18px]" style={{ color: '#4a9eff' }} />
                            </div>
                            <div className="ml-3 min-w-0 flex-1">
                                <p style={{ fontSize: 14, fontWeight: 600, color: 'white' }}>{s.title}</p>
                                <p className="mt-1" style={{ fontSize: 12, color: MUTED, lineHeight: 1.5 }}>
                                    {s.desc}
                                </p>
                            </div>
                            {s.done && (
                                <div
                                    className="flex shrink-0 items-center justify-center"
                                    style={{
                                        width: 24,
                                        height: 24,
                                        border: '2px solid #22c55e',
                                        borderRadius: '50%',
                                    }}
                                >
                                    <Check className="h-3.5 w-3.5" style={{ color: '#22c55e' }} strokeWidth={3} />
                                </div>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
