import React from 'react';
import { motion } from 'framer-motion';

const stats = [
    { value: '2.4M+', label: 'Total Users Worldwide' },
    { value: '$450M', label: 'Total Value Locked' },
    { value: '142', label: 'Countries Supported' },
    { value: '99.9%', label: 'Uptime Reliability' }
];

export default function TrustStats() {
    return (
        <section className="w-full py-12 border-y border-white/5 bg-black/20">
            <div className="max-w-6xl mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="flex flex-col items-center text-center"
                        >
                            <div className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500 mb-2 drop-shadow-sm">
                                {stat.value}
                            </div>
                            <div className="text-sm md:text-base text-gray-400 font-medium tracking-wide">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
