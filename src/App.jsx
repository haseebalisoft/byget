import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DashboardPreview from './components/DashboardPreview';
import StakingPlans from './components/StakingPlans';
import GPUMining from './components/GPUMining';
import EarningsSimulator from './components/EarningsSimulator';
import TrustStats from './components/TrustStats';
import Security from './components/Security';
import Footer from './components/Footer';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import VerifyEmail from './pages/VerifyEmail.jsx';
import VerifyOtp from './pages/VerifyOtp.jsx';
import ForgotPassword from './pages/ForgotPassword.jsx';
import ResetPassword from './pages/ResetPassword.jsx';
import Home from './pages/Home.jsx';

function LandingPage() {
    return (
        <div className="min-h-screen bg-dark overflow-hidden relative selection:bg-primary/30 selection:text-white">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none animate-blob" />
            <div className="absolute top-[20%] right-[-10%] w-[35%] h-[45%] bg-secondary/10 rounded-full blur-[150px] mix-blend-screen pointer-events-none animate-blob animation-delay-2000" />
            <div className="absolute bottom-[-10%] left-[20%] w-[50%] h-[40%] bg-primary-dark/20 rounded-full blur-[150px] mix-blend-screen pointer-events-none animate-blob animation-delay-4000" />

            <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/stardust.png')] opacity-20 pointer-events-none mix-blend-overlay" />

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

function App() {
    return (
        <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/verify-email" element={<VerifyEmail />} />
            <Route path="/verify-otp" element={<VerifyOtp />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/home" element={<Home />} />
            <Route path="/mining-app" element={<Home />} />
        </Routes>
    );
}

export default App;
