import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function AuthPageShell({ title, subtitle, children }) {
    const navigate = useNavigate();

    const goBack = () => {
        if (window.history.length > 1) navigate(-1);
        else navigate('/');
    };

    return (
        <div className="min-h-screen bg-dark relative selection:bg-primary/30 selection:text-white overflow-x-hidden flex flex-col items-center justify-start pt-8 pb-16 px-4 sm:px-6">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none animate-blob" />
            <div className="absolute top-[20%] right-[-10%] w-[35%] h-[45%] bg-secondary/10 rounded-full blur-[150px] mix-blend-screen pointer-events-none animate-blob animation-delay-2000" />
            <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/stardust.png')] opacity-20 pointer-events-none mix-blend-overlay" />

            <div className="relative z-10 w-full max-w-md mx-auto">
                <button
                    type="button"
                    onClick={goBack}
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                </button>

                <h1 className="mt-8 text-3xl sm:text-4xl font-bold text-white text-center">{title}</h1>
                <p className="mt-2 text-center text-gray-400 text-sm sm:text-base">{subtitle}</p>

                <div className="mt-8">{children}</div>
            </div>
        </div>
    );
}
