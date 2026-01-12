import React from 'react';
import { Layers, Activity, Shield } from 'lucide-react';

const icons = {
    analytics: Activity,
    automation: Layers,
    security: Shield,
};

const FeatureItem = ({ icon: Icon, title, description }) => (
    <div className="flex flex-col items-start group hover:bg-slate-50 p-6 rounded-3xl transition-colors">
        <div className="w-12 h-12 bg-white border border-slate-100 shadow-sm rounded-2xl flex items-center justify-center mb-6 text-slate-900 group-hover:scale-110 transition-transform duration-300">
            <Icon size={24} strokeWidth={1.5} />
        </div>
        <h3 className="text-xl font-semibold text-slate-900 mb-3">{title}</h3>
        <p className="text-slate-500 leading-relaxed">{description}</p>
    </div>
);

const Features = () => {
    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
                    <FeatureItem
                        icon={icons.analytics}
                        title="Real-time Analytics"
                        description="Gain instant insights into occupancy, revenue, and maintenance with our intuitive dashboard."
                    />
                    <FeatureItem
                        icon={icons.automation}
                        title="Workflow Automation"
                        description="Automate lease renewals, rent collection, and maintenance requests to save hours every week."
                    />
                    <FeatureItem
                        icon={icons.security}
                        title="Enterprise Security"
                        description="Bank-grade encryption and role-based access control to keep your sensitive data secure."
                    />
                </div>
            </div>
        </section>
    );
};

export default Features;
