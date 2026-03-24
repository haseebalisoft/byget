import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Zap, Activity } from 'lucide-react';

export default function GPUMining() {
    return (
        <section className="w-full py-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-6 text-primary-light font-medium text-sm">
                        <Cpu size={16} />
                        <span>AI Optimized Rigs</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Next-Gen <span className="text-gradient">GPU Mining</span> Infrastructure
                    </h2>
                    <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                        Our enterprise-grade GPU clusters are optimized by advanced AI algorithms to switch between the most profitable algorithms in real-time. Maximize your hash rate without managing hardware.
                    </p>

                    <div className="space-y-6">
                        {[
                            { label: 'Total Network Hash Rate', value: '14.5 EH/s', icon: Activity, color: 'text-primary' },
                            { label: 'Active Miners Online', value: '42,891', icon: Cpu, color: 'text-secondary' },
                            { label: 'Avg Daily Yield', value: '$840K+', icon: Zap, color: 'text-yellow-400' }
                        ].map(stat => (
                            <div key={stat.label} className="flex items-center space-x-4 bg-white/5 p-4 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                                <div className={`p-3 rounded-xl bg-white/5 ${stat.color} shadow-inner`}>
                                    <stat.icon size={24} />
                                </div>
                                <div>
                                    <div className="text-sm text-gray-400">{stat.label}</div>
                                    <div className="text-2xl font-bold tracking-tight">{stat.value}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative h-full min-h-[400px]"
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full blur-[100px]"></div>

                    <div className="relative z-10 w-full h-full glass-card rounded-[2rem] border border-white/10 p-2 overflow-hidden bg-black/40">
                        {/* Simulated Server Rack Graphic */}
                        <div className="w-full h-full bg-[#0a0a0f] rounded-[1.5rem] p-6 flex flex-col space-y-4 shadow-inner border border-white/5 relative">
                            {/* Scanline effect */}
                            <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] opacity-20 pointer-events-none rounded-[1.5rem]"></div>

                            {[1, 2, 3, 4].map((server) => (
                                <div key={server} className="flex-1 bg-black/50 border border-white/5 rounded-xl p-4 flex items-center justify-between group hover:bg-white/5 transition-all relative overflow-hidden">
                                    <div className="absolute left-0 top-0 w-1 h-full bg-primary/20 group-hover:bg-primary transition-colors"></div>
                                    <div className="flex items-center space-x-4">
                                        <div className="w-3 h-3 rounded-full bg-secondary animate-pulse shadow-[0_0_10px_rgba(0,210,255,0.8)]"></div>
                                        <div className="font-mono text-xs text-gray-500 group-hover:text-primary-light transition-colors">NVIDIA RTX 4090 CLUSTER #{server}</div>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <div className="text-xs text-gray-400 font-mono hidden sm:block">TEMP: 62°C</div>
                                        <div className="h-6 w-16 bg-white/5 rounded overflow-hidden relative">
                                            <motion.div
                                                initial={{ width: "40%" }}
                                                animate={{ width: ["40%", "85%", "60%", "95%"] }}
                                                transition={{ repeat: Infinity, duration: 3 + Math.random() * 2, ease: "easeInOut" }}
                                                className={`h-full bg-gradient-to-r ${server % 2 === 0 ? 'from-primary to-secondary' : 'from-primary-dark to-primary-light'}`}
                                            ></motion.div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
