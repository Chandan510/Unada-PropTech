import React from 'react';
const Navbar = () => {
    return (
        <div className="fixed top-8 left-1/2 -translate-x-1/2 w-[70%] z-50 flex justify-center">
            <nav className="bg-white/20 backdrop-blur-lg border border-white/30 shadow-lg shadow-slate-900/5 rounded-3xl px-6 py-3 flex items-center justify-between w-full transition-all">
                {/* Logo */}
                <div className="flex items-center pl-2">
                    <span className="text-lg font-semibold tracking-tight text-slate-900">
                        Unada
                    </span>
                </div>
                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center space-x-6">
                    {['Home', 'About', 'Products', 'Testimonials', 'Contact'].map((item) => (
                        <a key={item} href="#" className="text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors">
                            {item}
                        </a>
                    ))}
                </div>
                {/* CTA */}
                <div className="flex items-center">
                    <button className="bg-slate-900 text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-slate-800 transition-all active:scale-95 shadow-md">
                        Get Access
                    </button>
                </div>
            </nav>
        </div>
    );
};
export default Navbar;
