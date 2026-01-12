import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';

const CTA = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) observer.unobserve(sectionRef.current);
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative py-32 bg-slate-50 overflow-hidden flex flex-col items-center justify-center border-t border-slate-100"
        >
            {/* 1. Subtle Background Animation & Ambient Element */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(200,220,255,0.1),transparent_70%)] opacity-50 pointer-events-none" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

            {/* Large faint circle gradient */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-100/20 rounded-full blur-[100px] pointer-events-none" />

            <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">

                {/* Headline */}
                <div
                    className={`transition-all duration-1000 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                >
                    <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
                        Ready to Transform Your Sales?
                    </h2>
                </div>

                {/* Subtext */}
                <div
                    className={`transition-all duration-1000 delay-200 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                >
                    <p className="text-xl text-slate-500 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                        Join the forward-thinking developers engaging buyers with immersive, high-conversion experiences.
                    </p>
                </div>

                {/* Buttons */}
                <div
                    className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 transition-all duration-1000 delay-400 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                >
                    {/* Primary Button */}
                    <button className="group relative bg-slate-900 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-slate-800 active:scale-95 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center gap-3 overflow-hidden">
                        <span className="relative z-10">Schedule a Demo</span>
                        <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                    </button>

                    {/* Secondary Button */}
                    <button className="group text-slate-600 bg-white border border-slate-200 px-8 py-4 rounded-full font-medium text-lg hover:text-slate-900 hover:border-slate-300 hover:bg-slate-50 active:scale-95 transition-all duration-300 flex items-center gap-2 shadow-sm hover:shadow-md">
                        <span>View Case Studies</span>
                        <ExternalLink size={18} className="opacity-50 group-hover:opacity-100 transition-opacity" />
                    </button>
                </div>

                {/* Trust Stats */}
                <div
                    className={`flex flex-wrap justify-center gap-x-8 gap-y-4 items-center text-slate-400 text-sm font-medium transition-all duration-1000 delay-600 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                >
                    <span className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                        Trusted by Top Developers
                    </span>
                    <span className="hidden sm:inline w-px h-4 bg-slate-300" />

                    <span>200+ Projects</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300" />
                    <span>5,000+ Properties</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300" />
                    <span>89% Satisfaction</span>
                </div>

            </div>
        </section>
    );
};

export default CTA;
