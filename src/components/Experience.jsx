import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeftRight, ChevronLeft, ChevronRight } from 'lucide-react';

const Experience = () => {
    const [sliderPosition, setSliderPosition] = useState(50);
    const [isDragging, setIsDragging] = useState(false);
    const containerRef = useRef(null);

    useEffect(() => {
        // Auto animate on load
        const start = 20;
        const end = 50;
        let current = start;
        const duration = 1500;
        const fps = 60;
        const stepTime = duration / fps;
        const stepValue = (end - start) / (duration / stepTime);

        // Initial delay, then animate
        const timer = setTimeout(() => {
            const interval = setInterval(() => {
                current += stepValue;
                if (current >= end) {
                    current = end;
                    clearInterval(interval);
                }
                setSliderPosition(current);
            }, stepTime);
        }, 500);

        return () => clearTimeout(timer);
    }, []);

    const handleMouseDown = () => {
        setIsDragging(true);
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    const handleMouseMove = (e) => {
        if (!isDragging || !containerRef.current) return;

        const rect = containerRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const width = rect.width;
        let percentage = (x / width) * 100;

        // Clamp between 0 and 100
        percentage = Math.max(0, Math.min(100, percentage));

        setSliderPosition(percentage);
    };

    return (
        <section className="py-12 min-h-screen bg-white flex flex-col items-center justify-center overflow-hidden">

            {/* Heading */}
            <div className="text-center mb-8 px-6">
                <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
                    From Blueprint to Reality
                </h2>
                <p className="text-lg text-slate-500 font-light max-w-2xl mx-auto">
                    Turn technical drawings into immersive experiences instantly.
                </p>
            </div>

            {/* Comparison Container */}
            <div
                ref={containerRef}
                className="relative w-full max-w-[1200px] h-[350px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl cursor-col-resize select-none mx-6 group border border-slate-200"
                onMouseDown={handleMouseDown}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                onMouseMove={handleMouseMove}
                onTouchStart={handleMouseDown}
                onTouchEnd={handleMouseUp}
                onTouchMove={(e) => {
                    // Touch handling
                    if (!containerRef.current) return;
                    const rect = containerRef.current.getBoundingClientRect();
                    const touch = e.touches[0];
                    const x = touch.clientX - rect.left;
                    const width = rect.width;
                    const percentage = Math.max(0, Math.min(100, (x / width) * 100));
                    setSliderPosition(percentage);
                }}
            >
                {/* Right Side (Photorealistic Render) */}
                <div className="absolute inset-0 w-full h-full bg-slate-900">
                    <img
                        src="/compare-render.png"
                        alt="Photorealistic 3D Render"
                        className="w-full h-full object-cover"
                    />
                    {/* Right Overlay Text */}
                    <div className="absolute top-1/2 right-6 md:right-16 -translate-y-1/2 text-right pointer-events-none z-10">
                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 text-shadow-lg drop-shadow-md">3D Masterpiece</h3>
                        <div className="text-white text-sm md:text-base font-medium space-y-1 drop-shadow-md">
                            <p>• Photorealistic Lighting</p>
                            <p>• Texture Detail</p>
                            <p>• Client Ready</p>
                        </div>
                    </div>
                    <div className="absolute inset-0 bg-black/10 pointer-events-none" />
                </div>

                {/* Left Side (Wireframe/CAD) - CLIPPED */}
                <div
                    className="absolute inset-0 w-full h-full bg-slate-900 overflow-hidden border-r-4 border-white shadow-[10px_0_50px_rgba(0,0,0,0.5)]"
                    style={{ width: `${sliderPosition}%` }}
                >
                    <img
                        src="/compare-wireframe.png"
                        alt="2D Wireframe CAD"
                        // Important: We need the image to stay fixed size relative to container, not stretch with div width
                        className="absolute top-0 left-0 max-w-none h-full object-cover"
                        style={{ width: containerRef.current ? containerRef.current.offsetWidth : '100%' }}
                    />
                    {/* Left Overlay Text */}
                    <div className="absolute top-1/2 left-6 md:left-16 -translate-y-1/2 text-left pointer-events-none z-10 w-max">
                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 text-shadow-lg drop-shadow-md bg-black/60 px-2 py-1 rounded-md inline-block">2D Blueprint</h3>
                        <div className="text-blue-300 text-sm md:text-base font-medium space-y-1 drop-shadow-md bg-black/60 px-2 py-2 rounded-md inline-block">
                            <p>• Technical Lines</p>
                            <p>• Raw Layout</p>
                            <p>• Concept Stage</p>
                        </div>
                    </div>
                    <div className="absolute inset-0 bg-blue-900/20 pointer-events-none" />
                </div>

                {/* Drag Handle */}
                <div
                    className="absolute top-0 bottom-0 w-1 bg-white cursor-col-resize z-20 shadow-[0_0_20px_rgba(0,0,0,0.5)]"
                    style={{ left: `${sliderPosition}%` }}
                >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 bg-white rounded-full flex items-center justify-center shadow-xl border-4 border-slate-100 text-slate-400 hover:scale-110 transition-transform">
                        <ArrowLeftRight size={24} className="text-slate-900" />
                    </div>
                </div>

            </div>

            <div className="mt-6 text-slate-400 text-sm font-medium uppercase tracking-widest flex items-center gap-2 animate-pulse">
                <ChevronLeft size={16} /> Drag to visualize <ChevronRight size={16} />
            </div>

        </section>
    );
};

export default Experience;
