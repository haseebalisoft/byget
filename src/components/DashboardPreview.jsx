import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Shield, Zap, Server, Award } from 'lucide-react';

const steps = [
    { id: 1, title: 'Bind Device', status: 'completed', icon: Server },
    { id: 2, title: 'Become Member', status: 'current', icon: Shield },
    { id: 3, title: 'Stake', status: 'upcoming', icon: Award },
    { id: 4, title: 'Run GPU Mining', status: 'upcoming', icon: Zap },
    { id: 5, title: 'Earn Rewards', status: 'upcoming', icon: CheckCircle2 },
];

export default function DashboardPreview() {
    return (
        <motion.section
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full z-20"
        >
            <div className="relative w-full max-w-5xl mx-auto rounded-3xl p-1 bg-gradient-to-b from-white/10 to-transparent">
                <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-3xl z-0"></div>
                <div className="relative glass-card rounded-[22px] p-6 md:p-10 border border-white/10 z-10 w-full overflow-hidden bg-black/60 shadow-2xl">

                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
                        <div>
                            <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">Mining Setup Progress</h3>
                            <p className="text-gray-400 mt-1">Complete steps to activate your rig</p>
                        </div>
                        <div className="mt-4 sm:mt-0 px-4 py-2 bg-primary/20 rounded-lg border border-primary/30 text-primary-light font-semibold font-mono tracking-widest text-shadow-sm">
                            20% COMPLETE
                        </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="relative w-full h-3 bg-white/5 rounded-full overflow-hidden mb-12 border border-white/5">
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: '20%' }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-secondary rounded-full shadow-[0_0_15px_rgba(0,210,255,0.8)]"
                        ></motion.div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                        {steps.map((step, index) => {
                            const Icon = step.icon;
                            const isCompleted = step.status === 'completed';
                            const isCurrent = step.status === 'current';
                            return (
                                <div key={step.id} className="relative flex flex-col items-center text-center group">
                                    <div className={`
                    w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300
                    ${isCompleted ? 'bg-primary border-primary shadow-[0_0_20px_rgba(130,71,255,0.4)] text-white' :
                                            isCurrent ? 'bg-white/10 border border-secondary text-secondary shadow-[0_0_15px_rgba(0,210,255,0.2)]' :
                                                'bg-white/5 border border-white/10 text-gray-500'}
                  `}>
                                        <Icon size={24} />
                                    </div>
                                    <h4 className={`font-semibold text-sm ${isCompleted || isCurrent ? 'text-white' : 'text-gray-500'}`}>
                                        {step.title}
                                    </h4>
                                    {isCompleted && (
                                        <div className="absolute top-0 right-[25%] -mr-2 -mt-2 bg-dark rounded-full">
                                            <CheckCircle2 size={16} className="text-secondary" />
                                        </div>
                                    )}
                                    {/* Connectors (hidden on mobile) */}
                                    {index < steps.length - 1 && (
                                        <div className="hidden md:block absolute top-7 left-[calc(50%+28px)] w-[calc(100%-56px)] h-[2px] bg-white/5">
                                            {isCompleted && <div className="h-full bg-primary/50 w-full"></div>}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                </div>
            </div>
        </motion.section>
    );
}
