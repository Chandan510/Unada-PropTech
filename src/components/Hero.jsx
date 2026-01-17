import React from 'react';

const Hero = () => {
    return (
        <div className="px-5 pt-5 pb-10">
            {/* Hero Image & Headline Container */}
            <div className="relative w-full h-[75vh] rounded-[1.5rem] overflow-hidden group">
                <img
                    src="/hero-new.webp"
                    alt="Modern Architecture"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/10 to-transparent" />

                <div className="absolute bottom-0 left-0 p-8 md:p-16 w-full md:w-2/3">
                    <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-white mb-6 leading-tight">
                        Property management, <br />
                        <span className="text-slate-200">reimagined.</span>
                    </h1>
                    <p className="text-lg md:text-xl text-slate-100 font-light max-w-lg mb-8 backdrop-blur-sm bg-white/10 p-4 rounded-xl border border-white/10">
                        UrbanX brings intelligence and simplicity to your real estate portfolio. Experience the power of a truly connected platform.
                    </p>
                </div>
            </div>

            {/* Stats & CTA Section */}
            <div className="max-w-7xl mx-auto mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="flex flex-col sm:flex-row gap-4">
                    <button className="bg-slate-900 text-white text-lg font-medium px-8 py-4 rounded-full hover:bg-slate-800 transition-all active:scale-95 shadow-xl shadow-slate-900/10">
                        Start Free Trial
                    </button>
                    <button className="text-slate-900 font-medium px-8 py-4 rounded-full hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 border border-slate-200 bg-white">
                        Watch 2 min Demo
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </button>
                </div>

                <div className="grid grid-cols-3 gap-8 border-l border-slate-200 pl-8 ml-auto">
                    <div>
                        <div className="text-3xl font-bold text-slate-900">45%</div>
                        <div className="text-sm text-slate-500 mt-1">Efficiency Boost</div>
                    </div>
                    <div>
                        <div className="text-3xl font-bold text-slate-900">2M+</div>
                        <div className="text-sm text-slate-500 mt-1">Units Managed</div>
                    </div>
                    <div>
                        <div className="text-3xl font-bold text-slate-900">99.9%</div>
                        <div className="text-sm text-slate-500 mt-1">Uptime SLA</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
