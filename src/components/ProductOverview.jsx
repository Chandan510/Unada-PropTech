import React from 'react';
import { MonitorPlay, Box, Sparkles } from 'lucide-react';

const ProductOverview = () => {
    const features = [
        {
            id: "01",
            icon: MonitorPlay,
            title: "Interactive Digital Sales Tools",
            description: "Empower your sales team with touch-enabled presentations and virtual tours.",
            image: "/feature-sales.png"
        },
        {
            id: "02",
            icon: Box,
            title: "Immersive Property Experiences",
            description: "Transport buyers into their future homes with photorealistic 3D environments.",
            image: "/feature-vr.png"
        },
        {
            id: "03",
            icon: Sparkles,
            title: "AI-Powered Visualization",
            description: "Instantly generate interior design variations tailored to client preferences.",
            image: "/feature-ai.png"
        }
    ];

    return (
        <section className="py-24 bg-slate-50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 tracking-tight">
                        Redefining Property Experiences
                    </h2>
                    <p className="text-lg text-slate-600 font-light leading-relaxed">
                        Harness the power of AI to create breathtaking visual narratives.
                        Our tools bridge the gap between imagination and reality, helping you sell deeper and faster.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                    {features.map((feature) => (
                        <div key={feature.id} className="bg-white rounded-[2rem] shadow-sm hover:shadow-md transition-shadow duration-300 border border-slate-100 flex flex-col items-start group overflow-hidden">
                            <div className="w-full h-48 overflow-hidden">
                                <img
                                    src={feature.image}
                                    alt={feature.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                />
                            </div>
                            <div className="p-8 w-full">
                                <div className="flex justify-between w-full items-start mb-6">
                                    <div className="p-3 bg-slate-50 rounded-2xl text-slate-900 group-hover:bg-slate-900 group-hover:text-white transition-colors duration-300 border border-slate-100">
                                        <feature.icon size={26} strokeWidth={1.5} />
                                    </div>
                                    <span className="text-4xl font-light text-slate-200 font-sans">{feature.id}</span>
                                </div>
                                <h3 className="text-xl font-semibold text-slate-900 mb-3 pr-4">
                                    {feature.title}
                                </h3>
                                <p className="text-slate-500 leading-relaxed text-sm">
                                    {feature.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductOverview;
