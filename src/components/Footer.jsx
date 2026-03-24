import React from 'react';
import { Globe, MessageSquare, Terminal, Cpu } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="w-full bg-black/50 border-t border-white/10 pt-16 pb-8 relative z-10 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center space-x-2 mb-6">
                            <div className="p-1.5 bg-gradient-to-br from-primary-light to-secondary rounded-lg text-dark">
                                <Cpu size={20} strokeWidth={2.5} />
                            </div>
                            <span className="text-2xl font-bold tracking-tight text-white">By<span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-secondary">get</span></span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            AI-driven cloud mining and staking platform. Democratizing access to high-performance GPU clusters for everyone.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"><Globe size={18} /></a>
                            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"><MessageSquare size={18} /></a>
                            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"><Terminal size={18} /></a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white mb-6 uppercase tracking-wider text-sm">Products</h4>
                        <ul className="space-y-4">
                            {['GPU Mining', 'AI Staking', 'Institutional', 'Pricing'].map(item => (
                                <li key={item}><a href="#" className="text-gray-400 hover:text-primary-light text-sm transition-colors">{item}</a></li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white mb-6 uppercase tracking-wider text-sm">Support</h4>
                        <ul className="space-y-4">
                            {['Help Center', 'API Documentation', 'System Status', 'Contact Us'].map(item => (
                                <li key={item}><a href="#" className="text-gray-400 hover:text-primary-light text-sm transition-colors">{item}</a></li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white mb-6 uppercase tracking-wider text-sm">Company</h4>
                        <ul className="space-y-4">
                            {['About Us', 'Careers', 'Privacy Policy', 'Terms of Service'].map(item => (
                                <li key={item}><a href="#" className="text-gray-400 hover:text-primary-light text-sm transition-colors">{item}</a></li>
                            ))}
                        </ul>
                    </div>

                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
                    <p>© {new Date().getFullYear()} Byget Technologies Ltd. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <span>Powered by AI</span>
                        <span>Secured by Vault</span>
                        <span>Global Data Centers</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
