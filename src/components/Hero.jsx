import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Wallet, Activity } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 flex flex-col items-center text-center w-full z-10">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-4xl px-4"
            >
                <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8 backdrop-blur-sm">
                    <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
                    </span>
                    <span className="text-secondary text-xs sm:text-sm font-medium tracking-wide">
                        Byget AI Mining V2.0 is Live
                    </span>
                </div>

                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
                    Start Earning with <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-light via-primary to-secondary text-glow">
                        AI Crypto Mining
                    </span>
                </h1>

                <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                    Stake, mine, and earn passive income with GPU-powered computing. Enter the next-generation of decentralized wealth creation.
                </p>

                <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
                    <Link
                        to="/home"
                        className="w-full sm:w-auto relative group inline-flex items-center justify-center bg-gradient-to-r from-primary to-secondary hover:from-primary-light hover:to-primary text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all transform hover:scale-105 neon-border"
                    >
                        <Activity className="mr-2 h-5 w-5" />
                        <span>Start Mining</span>
                        <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Link>

                    <Link
                        to="/login"
                        className="w-full sm:w-auto p-[1.5px] rounded-2xl bg-gradient-to-r from-white/20 to-white/5 hover:from-primary-light hover:to-secondary transition-all group overflow-hidden touch-manipulation"
                    >
                        <div className="inline-flex items-center justify-center w-full bg-dark/90 backdrop-blur-md px-8 py-4 rounded-2xl font-semibold text-lg text-white group-hover:bg-dark/60 transition-colors">
                            <Wallet className="mr-2 h-5 w-5 text-gray-400 group-hover:text-primary-light transition-colors" />
                            <span>Connect Wallet</span>
                        </div>
                    </Link>
                </div>
            </motion.div>

            {/* Floating 3D-like elements (CSS simulated) */}
            <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                className="hidden lg:block absolute right-[5%] top-[20%] w-24 h-24 bg-gradient-to-tr from-primary to-black rounded-3xl border border-white/20 backdrop-blur-sm opacity-60 rotate-12 shadow-[0_0_50px_rgba(130,71,255,0.3)]"
            ></motion.div>
            <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                className="hidden lg:block absolute left-[10%] top-[40%] w-16 h-16 bg-gradient-to-br from-secondary to-black rounded-full border border-white/20 backdrop-blur-sm opacity-50 -rotate-12 shadow-[0_0_40px_rgba(0,210,255,0.3)]"
            ></motion.div>
        </section>
    );
}
