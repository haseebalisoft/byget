import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Lock, Fingerprint } from 'lucide-react';

const securityFeatures = [
    {
        icon: ShieldAlert,
        title: 'AI Threat Monitoring',
        description: 'Real-time anomaly detection identifying and neutralizing malicious activity before it reaches your assets.',
        color: 'text-primary'
    },
    {
        icon: Lock,
        title: 'Military-Grade Encryption',
        description: 'All transactions and data are secured with AES-256 encryption, ensuring uncompromised safety.',
        color: 'text-secondary'
    },
    {
        icon: Fingerprint,
        title: 'Biometric MFA',
        description: 'Multi-factor authentication mandatory for all withdrawals and critical account changes.',
        color: 'text-blue-400'
    }
];

export default function Security() {
    return (
        <section className="w-full py-20 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl max-h-[400px] bg-primary/5 blur-[150px] pointer-events-none rounded-full" />

            <div className="text-center mb-16 relative z-10">
                <h2 className="text-4xl md:text-5xl font-bold mb-4">Enterprise-Level <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-secondary">Security</span></h2>
                <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">Your funds are protected by industry-leading protocols and audited by top-tier security firms.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10 max-w-6xl mx-auto">
                {securityFeatures.map((feature, index) => {
                    const Icon = feature.icon;
                    return (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className="glass-card rounded-[2rem] p-8 border border-white/5 bg-gradient-to-b from-white/5 to-transparent hover:border-white/20 transition-all hover:-translate-y-2 group"
                        >
                            <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${feature.color}`}>
                                <Icon size={28} />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
                            <p className="text-gray-400 leading-relaxed text-sm">{feature.description}</p>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
}
