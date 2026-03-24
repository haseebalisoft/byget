import React from 'react';
import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';

const plans = [
    {
        name: 'Basic',
        roi: '8-12%',
        lockPeriod: '30 Days',
        earnings: '$150/mo',
        features: ['Standard Hash Rate', 'Daily Payouts', 'Community Support'],
        recommended: false,
        color: 'from-gray-500 to-gray-700'
    },
    {
        name: 'Pro',
        roi: '18-24%',
        lockPeriod: '90 Days',
        earnings: '$600/mo',
        features: ['GPU Accelerated Mining', 'Priority Payouts', '24/7 Premium Support', 'AI Optimization'],
        recommended: true,
        color: 'from-primary to-secondary'
    },
    {
        name: 'VIP',
        roi: '30-40%',
        lockPeriod: '180 Days',
        earnings: '$2,500/mo',
        features: ['Dedicated Mining Rig', 'Instant Withdrawals', 'Personal Account Manager', 'Custom ROI Strategy'],
        recommended: false,
        color: 'from-yellow-400 to-orange-500'
    }
];

export default function StakingPlans() {
    return (
        <section className="w-full pt-16">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-4">Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-secondary">Staking Plan</span></h2>
                <p className="text-gray-400 max-w-2xl mx-auto text-lg">Select a plan that fits your investment goals. Our AI dynamically allocates resources for maximum yield.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
                {plans.map((plan, index) => (
                    <motion.div
                        key={plan.name}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, delay: index * 0.2 }}
                        className={`relative rounded-3xl p-[1px] ${plan.recommended ? 'bg-gradient-to-b from-primary to-secondary shadow-[0_0_30px_rgba(130,71,255,0.3)] transform md:-translate-y-4' : 'bg-white/10'}`}
                    >
                        {plan.recommended && (
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-primary to-secondary px-4 py-1 rounded-full text-xs font-bold tracking-wider flex items-center shadow-lg">
                                <Star size={12} className="mr-1" /> MOST POPULAR
                            </div>
                        )}
                        <div className={`glass-card h-full rounded-[22px] p-8 ${plan.recommended ? 'bg-black/80' : 'bg-black/40'} flex flex-col`}>
                            <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                            <div className="flex items-baseline mb-6 space-x-2">
                                <span className={`text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r ${plan.color}`}>{plan.roi}</span>
                                <span className="text-gray-400 font-medium">ROI</span>
                            </div>

                            <div className="space-y-4 mb-8 flex-grow">
                                <div className="flex justify-between border-b border-white/5 pb-2">
                                    <span className="text-gray-400">Lock Period</span>
                                    <span className="font-semibold text-white">{plan.lockPeriod}</span>
                                </div>
                                <div className="flex justify-between border-b border-white/5 pb-2">
                                    <span className="text-gray-400">Est. Earnings</span>
                                    <span className="font-semibold text-secondary">{plan.earnings}</span>
                                </div>
                                <div className="pt-4 space-y-3">
                                    {plan.features.map(f => (
                                        <div key={f} className="flex items-start text-sm">
                                            <Check size={16} className="text-primary mr-2 flex-shrink-0 mt-0.5" />
                                            <span className="text-gray-300">{f}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <button className={`w-full py-3 rounded-xl font-bold transition-all ${plan.recommended
                                    ? 'bg-gradient-to-r from-primary to-secondary text-white hover:shadow-[0_0_20px_rgba(130,71,255,0.6)]'
                                    : 'bg-white/10 text-white hover:bg-white/20'
                                }`}>
                                Select {plan.name}
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
