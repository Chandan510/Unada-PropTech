import React from 'react';

const CityscapeBackground = () => {
    return (
        <div className="absolute inset-x-0 bottom-0 h-96 w-full overflow-hidden pointer-events-none opacity-[0.07]">
            <svg
                viewBox="0 0 1440 320"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full preserve-3d"
                preserveAspectRatio="none"
            >
                {/* Layer 1: Background Silhouette - Very subtle */}
                <path
                    fill="currentcolor"
                    d="M0,320L0,220L40,220L40,240L80,240L80,200L120,200L120,280L180,280L180,160L240,160L240,320L300,320L300,180L360,180L360,320L420,320L420,200L500,200L500,320L580,320L580,140L640,140L640,320L700,320L700,160L760,160L760,320L820,320L820,220L900,220L900,320L960,320L960,120L1020,120L1020,320L1080,320L1080,240L1140,240L1140,320L1200,320L1200,180L1260,180L1260,320L1320,320L1320,260L1440,260L1440,320Z"
                    className="text-slate-900 opacity-20"
                />

                {/* Layer 2: Stroke Details - Crisp Lines */}
                {/* Left Cluster */}
                <path d="M50 320 V150 H120 V320" stroke="currentColor" strokeWidth="1" className="text-slate-800" />
                <path d="M120 320 V180 H180 V320" stroke="currentColor" strokeWidth="1" className="text-slate-800" />
                <line x1="50" y1="170" x2="120" y2="170" stroke="currentColor" strokeWidth="0.5" />
                <line x1="50" y1="190" x2="120" y2="190" stroke="currentColor" strokeWidth="0.5" />
                <line x1="50" y1="210" x2="120" y2="210" stroke="currentColor" strokeWidth="0.5" />

                {/* Tall Tower with Antenna */}
                <path d="M250 320 V100 H320 V320" stroke="currentColor" strokeWidth="1.5" className="text-slate-800" />
                <path d="M285 100 V60" stroke="currentColor" strokeWidth="1" />
                <path d="M250 120 H320" stroke="currentColor" strokeWidth="0.5" />
                <path d="M250 140 H320" stroke="currentColor" strokeWidth="0.5" />
                <path d="M250 160 H320" stroke="currentColor" strokeWidth="0.5" />
                <path d="M250 180 H320" stroke="currentColor" strokeWidth="0.5" />

                {/* Modern Sloped Building */}
                <path d="M400 320 V140 L480 120 V320" stroke="currentColor" strokeWidth="1" className="text-slate-800" />
                <line x1="400" y1="160" x2="480" y2="145" stroke="currentColor" strokeWidth="0.5" />
                <line x1="400" y1="180" x2="480" y2="165" stroke="currentColor" strokeWidth="0.5" />
                <line x1="400" y1="200" x2="480" y2="185" stroke="currentColor" strokeWidth="0.5" />

                {/* Center Cluster */}
                <path d="M600 320 V200 H700 V320" stroke="currentColor" strokeWidth="1" className="text-slate-800" />
                <rect x="620" y="220" width="10" height="10" stroke="currentColor" strokeWidth="0.5" />
                <rect x="650" y="220" width="10" height="10" stroke="currentColor" strokeWidth="0.5" />
                <rect x="620" y="250" width="10" height="10" stroke="currentColor" strokeWidth="0.5" />
                <rect x="650" y="250" width="10" height="10" stroke="currentColor" strokeWidth="0.5" />

                {/* Iconic Skyscraper */}
                <path d="M800 320 V80 L850 40 L900 80 V320" stroke="currentColor" strokeWidth="1.5" className="text-slate-800" />
                <line x1="850" y1="40" x2="850" y2="320" stroke="currentColor" strokeWidth="0.5" />
                <line x1="800" y1="120" x2="900" y2="120" stroke="currentColor" strokeWidth="0.5" />
                <line x1="800" y1="160" x2="900" y2="160" stroke="currentColor" strokeWidth="0.5" />
                <line x1="800" y1="200" x2="900" y2="200" stroke="currentColor" strokeWidth="0.5" />

                {/* Right Side Tech Buildings */}
                <path d="M1000 320 V160 H1100 V320" stroke="currentColor" strokeWidth="1" />
                <path d="M1000 160 L1020 140 H1080 L1100 160" stroke="currentColor" strokeWidth="1" />

                <path d="M1200 320 V100 H1260 V320" stroke="currentColor" strokeWidth="1" />
                <line x1="1200" y1="100" x2="1260" y2="120" stroke="currentColor" strokeWidth="0.5" />
                <line x1="1200" y1="140" x2="1260" y2="160" stroke="currentColor" strokeWidth="0.5" />

            </svg>
        </div>
    );
};

export default CityscapeBackground;
