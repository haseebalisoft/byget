import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Cpu, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-lg border-b border-white/10' : 'bg-transparent'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <Link to="/" className="flex items-center space-x-2">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                            className="flex items-center space-x-2"
                        >
                            <div className="p-2 bg-gradient-to-br from-primary-light to-secondary rounded-xl text-dark">
                                <Cpu size={24} strokeWidth={2.5} />
                            </div>
                            <span className="text-2xl font-bold tracking-tight text-white">By<span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-secondary">get</span></span>
                        </motion.div>
                    </Link>

                    <div className="hidden md:flex space-x-8 items-center">
                        {['Products', 'Mining', 'Staking', 'Company'].map((item, index) => (
                            <motion.a
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                key={item}
                                href="#"
                                className="text-gray-300 hover:text-white transition-colors text-sm font-medium tracking-wide"
                            >
                                {item}
                            </motion.a>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className="hidden md:flex items-center space-x-4"
                    >
                        <Link
                            to="/login"
                            className="text-gray-300 hover:text-white font-medium text-sm transition-colors"
                        >
                            Log In
                        </Link>
                        <Link
                            to="/home"
                            className="bg-gradient-to-r from-primary to-primary-dark hover:from-primary-light hover:to-primary text-white px-6 py-2.5 rounded-xl font-medium text-sm shadow-[0_0_15px_rgba(130,71,255,0.4)] transition-all transform hover:scale-105"
                        >
                            Start mining
                        </Link>
                    </motion.div>

                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-300 hover:text-white">
                            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {isMobileMenuOpen && (
                <div className="md:hidden glass-panel border-b border-white/10 absolute top-20 w-full left-0">
                    <div className="px-4 py-4 space-y-4 flex flex-col items-center">
                        {['Products', 'Mining', 'Staking', 'Company'].map((item) => (
                            <a key={item} href="#" className="block text-gray-300 font-medium text-lg">{item}</a>
                        ))}
                        <Link
                            to="/login"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="w-full text-center text-gray-300 font-medium py-2"
                        >
                            Log In
                        </Link>
                        <Link
                            to="/home"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="w-full bg-gradient-to-r from-primary to-primary-dark text-white px-6 py-3 rounded-xl font-medium neon-border shadow-lg text-center"
                        >
                            Start mining
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
}
