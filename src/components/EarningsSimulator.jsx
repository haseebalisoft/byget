import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator } from 'lucide-react';

export default function EarningsSimulator() {
    const [investment, setInvestment] = useState(5000);

    // Fake calculation for visual purposes
    const daily = (investment * 0.005).toFixed(2);
    const monthly = (investment * 0.15).toFixed(2);
    const yearly = (investment * 1.8).toFixed(2);

    const calculateHeight = (val) => {
        return Math.min(100, Math.max(10, (val / 10000) * 100)) + '%';
    };

    return (
        <section className="w-full py-16 max-w-4xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="glass-card rounded-[2rem] p-8 md:p-12 border border-white/10 bg-black/60 relative overflow-hidden"
            >
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-secondary/20 rounded-full blur-[80px]"></div>

                <div className="flex items-center space-x-3 mb-8">
                    <div className="p-3 bg-white/5 rounded-xl text-secondary">
                        <Calculator size={24} />
                    </div>
                    <h2 className="text-3xl font-bold">Earnings Simulator</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Input Area */}
                    <div className="flex flex-col justify-center">
                        <label className="text-gray-400 font-medium mb-4 block">Initial Investment Amount (USD)</label>
                        <div className="text-4xl font-bold text-white mb-6 tracking-tight">${investment.toLocaleString()}</div>

                        <input
                            type="range"
                            min="100"
                            max="50000"
                            step="100"
                            value={investment}
                            onChange={(e) => setInvestment(Number(e.target.value))}
                            className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary focus:outline-none"
                            style={{
                                background: `linear-gradient(to right, #8247FF 0%, #00D2FF ${(investment / 50000) * 100}%, rgba(255,255,255,0.1) ${(investment / 50000) * 100}%, rgba(255,255,255,0.1) 100%)`
                            }}
                        />
                        <div className="flex justify-between text-xs text-gray-500 mt-2 font-mono">
                            <span>$100</span>
                            <span>$50,000</span>
                        </div>
                    </div>

                    {/* Results Area */}
                    <div className="grid grid-cols-3 gap-4 items-end h-48 border-b border-white/10 pb-4 relative">
                        <div className="absolute top-0 left-0 w-full h-[1px] border-t border-dashed border-white/5"></div>
                        <div className="absolute top-1/2 left-0 w-full h-[1px] border-t border-dashed border-white/5"></div>

                        {[
                            { label: 'Daily', val: daily, color: 'bg-primary/40', height: `${Math.min(30, (daily / 1000) * 100 + 10)}%` },
                            { label: 'Monthly', val: monthly, color: 'bg-primary/70', height: `${Math.min(60, (monthly / 10000) * 100 + 20)}%` },
                            { label: 'Yearly', val: yearly, color: 'bg-gradient-to-t from-primary to-secondary', height: `${Math.min(100, (yearly / 50000) * 100 + 40)}%` }
                        ].map((bar, i) => (
                            <div key={bar.label} className="flex flex-col items-center group">
                                <div className="text-sm font-bold text-white mb-2 opacity-0 group-hover:opacity-100 transition-opacity absolute -top-8">${parseFloat(bar.val).toLocaleString()}</div>
                                <motion.div
                                    layout
                                    initial={{ height: 0 }}
                                    animate={{ height: bar.height }}
                                    transition={{ type: "spring", stiffness: 100, damping: 20 }}
                                    className={`w-12 sm:w-16 rounded-t-xl ${bar.color} relative overflow-hidden`}
                                >
                                    <div className="absolute top-0 left-0 w-full h-1 bg-white/50"></div>
                                </motion.div>
                                <span className="text-xs text-gray-400 mt-3 font-medium uppercase tracking-wider">{bar.label}</span>
                                <span className="text-white font-bold mt-1 text-sm">${parseFloat(bar.val).toLocaleString()}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
