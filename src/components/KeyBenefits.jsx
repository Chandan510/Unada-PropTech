import React, { useState } from 'react';
import { Command, TrendingUp, Globe, Clock, BarChart3, ShieldCheck, Zap } from 'lucide-react';

const KeyBenefits = () => {
    const [hoveredIndex, setHoveredIndex] = useState(null);

    // High Impact Content (Preserved)
    const stats = [
        {
            id: 1,
            value: "40%",
            label: "FASTER CLOSING",
            title: "Accelerated Sales Cycles",
            desc: "Reduce time-to-close with instant virtual walkthroughs.",
            icon: Clock,
            color: "text-blue-500",
            bg: "bg-blue-50",
        },
        {
            id: 2,
            value: "3x",
            label: "HIGHER ENGAGEMENT",
            title: "Immersive Buyer Experience",
            desc: "Keep prospects engaged longer with interactive 3D.",
            icon: Zap,
            color: "text-amber-500",
            bg: "bg-amber-50",
        },
        {
            id: 3,
            value: "100%",
            label: "REMOTE CAPABILITY",
            title: "Global Reach",
            desc: "Sell to international investors without travel costs.",
            icon: Globe,
            color: "text-cyan-500",
            bg: "bg-cyan-50",
        },
        {
            id: 4,
            value: "ROI",
            label: "MAXIMIZED RETURNS",
            title: "Zero Staging Costs",
            desc: "Eliminate physical staging expenses entirely.",
            icon: TrendingUp,
            color: "text-emerald-500",
            bg: "bg-emerald-50",
        },
        {
            id: 5,
            value: "Data",
            label: "ACTIONABLE INSIGHTS",
            title: "Buyer Intelligence",
            desc: "Track hotspots and interest in real-time.",
            icon: BarChart3,
            color: "text-violet-500",
            bg: "bg-violet-50",
        },
        {
            id: 6,
            value: "Trust",
            label: "BRAND AUTHORITY",
            title: "Market Leadership",
            desc: "Position your agency as a tech-forward innovator.",
            icon: ShieldCheck,
            color: "text-rose-500",
            bg: "bg-rose-50",
        },
    ];

    // Radar Positions (Stretched Layout)
    const positions = [
        { top: '10%', left: '20%' },    // Top Left
        { top: '10%', right: '20%' },   // Top Right
        { top: '45%', left: '5%' },     // Far Left
        { top: '45%', right: '5%' },    // Far Right
        { bottom: '10%', left: '20%' }, // Bottom Left
        { bottom: '10%', right: '20%' } // Bottom Right
    ];

    return (
        <section className="py-24 md:py-32 bg-white min-h-screen flex flex-col items-center justify-center relative overflow-hidden" id="benefits">

            {/* Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

            {/* Header */}
            <div className="text-center mb-16 relative z-10 max-w-3xl px-6">
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6">
                    Impact That Scales
                </h2>
                <p className="text-lg text-slate-500 font-light">
                    Designed for decision makers who demand efficiency, reach, and ROI.
                </p>
            </div>

            {/* Radar Container */}
            <div className="relative w-full max-w-[1400px] aspect-[4/3] md:aspect-[2/1] hidden md:block">

                {/* Central Hub */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                    <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(0,0,0,0.1)] border border-slate-100 relative">
                        <div className="absolute inset-0 rounded-full border border-slate-100 animate-ping opacity-20" />
                        <Command size={32} className="text-slate-900" />
                    </div>
                </div>

                {/* Concentric Orbits (Solid lines per '2 previous' request implied) */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] border border-slate-200 rounded-[100%] opacity-50" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] border border-slate-200 rounded-[100%] opacity-30" />

                {/* Connection Lines - SOLID (Reverting dots) */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                    {stats.map((stat, i) => {
                        const cx = "50%";
                        const cy = "50%";
                        const pos = positions[i];
                        let ex = pos.left ? parseFloat(pos.left) : (100 - parseFloat(pos.right));
                        let ey = pos.top ? parseFloat(pos.top) : (100 - parseFloat(pos.bottom));

                        // Heuristic tweaks
                        if (pos.left) ex += 10;
                        if (pos.right) ex -= 10;
                        if (pos.top) ey += 8;
                        if (pos.bottom) ey -= 8;

                        return (
                            <line
                                key={i}
                                x1={cx} y1={cy}
                                x2={`${ex}%`} y2={`${ey}%`}
                                stroke="#cbd5e1"
                                strokeWidth="1.5"
                                // No strokeDasharray => Solid Lines
                                className="transition-all duration-1000"
                                style={{ opacity: hoveredIndex === i ? 1 : 0.4 }}
                            />
                        );
                    })}
                </svg>

                {/* Benefit Cards */}
                {stats.map((stat, i) => (
                    <div
                        key={i}
                        className="absolute transition-all duration-500 hover:z-30 group"
                        style={{
                            ...positions[i],
                            transform: hoveredIndex === i ? 'scale(1.05)' : 'scale(1)'
                        }}
                        onMouseEnter={() => setHoveredIndex(i)}
                        onMouseLeave={() => setHoveredIndex(null)}
                    >
                        <div className="flex bg-white p-4 md:p-5 rounded-2xl shadow-sm hover:shadow-xl border border-slate-100 w-[280px] md:w-[320px] transition-all duration-300 items-start gap-4">
                            <div className={`shrink-0 w-12 h-12 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center`}>
                                <stat.icon size={24} strokeWidth={2} />
                            </div>
                            <div className="flex-1">
                                <div className={`text-2xl font-bold ${stat.color} mb-1 flex items-center gap-2`}>
                                    {stat.value}
                                </div>
                                <h3 className="font-semibold text-slate-800 leading-tight mb-1">
                                    {stat.title}
                                </h3>
                                <p className="text-xs text-slate-500 leading-relaxed">
                                    {stat.desc}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Mobile Fallback */}
            <div className="md:hidden grid grid-cols-1 gap-6 px-6 w-full max-w-md">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-5">
                        <div className={`shrink-0 w-14 h-14 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center`}>
                            <stat.icon size={28} />
                        </div>
                        <div>
                            <div className={`text-2xl font-bold ${stat.color} mb-1`}>{stat.value}</div>
                            <h3 className="font-semibold text-slate-800">{stat.title}</h3>
                            <p className="text-xs text-slate-500">{stat.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default KeyBenefits;
