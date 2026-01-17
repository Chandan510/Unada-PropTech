import React from 'react';
import CityscapeBackground from './CityscapeBackground';

const Footer = () => {
    const footerLinks = {
        'Product': ['Overview', 'Virtual Tours', 'Sales Enablement', 'Analytics', 'Pricing'],
        'Company': ['About Us', 'Careers', 'Blog', 'Press', 'Partners'],
        'Resources': ['Documentation', 'API Reference', 'Community', 'Help Center'],
        'Legal': ['Privacy Policy', 'Terms of Service', 'Security', 'Sitemap']
    };

    return (
        <footer className="px-4 md:px-6 pb-6 pt-10"> {/* Outer padding for float effect */}
            <div className="relative bg-[#f5f5f7] rounded-[2rem] overflow-hidden">

                {/* Architecture Background */}
                <CityscapeBackground />

                {/* Subtle noise/texture overlay to mimic concrete/paper */}
                <div className="absolute inset-0 opacity-30 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-multiply pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-white/40 to-transparent pointer-events-none" />

                <div className="relative z-10 max-w-5xl mx-auto px-8 py-12 md:py-16 text-slate-500 text-[12px] leading-relaxed font-sans">

                    {/* Top Disclaimer / Breadcrumb area */}
                    <div className="border-b border-slate-300/50 pb-6 mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <p>
                            <span className="font-semibold text-slate-700">UrbanX AI</span> &gt; Enterprise Real Estate Platform
                        </p>
                        {/* Optional Tagline or Icon */}
                        <div className="flex items-center gap-2 opacity-50">
                            <div className="w-2 h-2 rounded-full bg-slate-400" />
                            <span>Designed for Modern Sales</span>
                        </div>
                    </div>

                    {/* Links Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
                        {Object.entries(footerLinks).map(([category, links]) => (
                            <div key={category} className="flex flex-col space-y-3">
                                <h4 className="font-semibold text-slate-900 mb-1 tracking-wide">{category}</h4>
                                <ul className="space-y-2.5">
                                    {links.map((link) => (
                                        <li key={link}>
                                            <a
                                                href="#"
                                                className="hover:text-slate-900 hover:underline transition-all duration-200"
                                            >
                                                {link}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    {/* Bottom Section */}
                    <div className="pt-6 border-t border-slate-300/50 flex flex-col md:flex-row justify-between items-center gap-4">

                        <div className="flex flex-col md:flex-row gap-2 md:gap-8 items-center text-center md:text-left">
                            <p>Copyright © {new Date().getFullYear()} UrbanX Inc. All rights reserved.</p>
                            <div className="flex gap-4 md:pl-4 md:border-l border-slate-300/50">
                                <a href="#" className="hover:text-slate-800 hover:underline">Privacy Policy</a>
                                <a href="#" className="hover:text-slate-800 hover:underline">Terms of Use</a>
                                <a href="#" className="hover:text-slate-800 hover:underline">Sales Policy</a>
                            </div>
                        </div>

                        <div className="flex gap-2 text-slate-400 font-medium hover:text-slate-700 cursor-pointer transition-colors">
                            <a href='http://chandansuthar.me/'>Desgined and developed by Chandan Suthar</a>
                        </div>

                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
