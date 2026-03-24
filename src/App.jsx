import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DashboardPreview from './components/DashboardPreview';
import StakingPlans from './components/StakingPlans';
import GPUMining from './components/GPUMining';
import EarningsSimulator from './components/EarningsSimulator';
import TrustStats from './components/TrustStats';
import Security from './components/Security';
import Footer from './components/Footer';

function App() {
    return (
        <div className="min-h-screen bg-dark overflow-hidden relative selection:bg-primary/30 selection:text-white">
            {/* Background Particles/Glow Effects */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none animate-blob" />
            <div className="absolute top-[20%] right-[-10%] w-[35%] h-[45%] bg-secondary/10 rounded-full blur-[150px] mix-blend-screen pointer-events-none animate-blob animation-delay-2000" />
            <div className="absolute bottom-[-10%] left-[20%] w-[50%] h-[40%] bg-primary-dark/20 rounded-full blur-[150px] mix-blend-screen pointer-events-none animate-blob animation-delay-4000" />

            {/* Particle overlay for extra texture */}
            <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/stardust.png')] opacity-20 pointer-events-none mix-blend-overlay"></div>

            <Navbar />

            <main className="relative z-10 flex flex-col items-center w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 pb-24">
                <Hero />
                <DashboardPreview />
                <StakingPlans />
                <GPUMining />
                <EarningsSimulator />
                <TrustStats />
                <Security />
            </main>

            <Footer />
        </div>
    );
}

export default App;
