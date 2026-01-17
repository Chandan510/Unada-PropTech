import React, { useState, useEffect } from 'react';

const Navbar = () => {
    const [isVisible, setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);

    useEffect(() => {
        const controlNavbar = () => {
            if (typeof window !== 'undefined') {
                // If scrolling down and past 100px, hide
                if (window.scrollY > lastScrollY && window.scrollY > 100) {
                    setIsVisible(false);
                } else {
                    // If scrolling up or at top, show
                    setIsVisible(true);
                }
                setLastScrollY(window.scrollY);
            }
        };

        window.addEventListener('scroll', controlNavbar);

        // Cleanup
        return () => {
            window.removeEventListener('scroll', controlNavbar);
        };
    }, [lastScrollY]);

    const navLinks = [
        { name: 'Products', href: '#products' },
        { name: 'Benefits', href: '#benefits' },
        { name: 'Experience', href: '#experience' },
        { name: 'Contact', href: '#contact' },
    ];

    const handleScrollTo = (e, href) => {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div
            className={`fixed top-8 left-1/2 -translate-x-1/2 w-[70%] z-50 flex justify-center transition-transform duration-300 ${isVisible ? 'translate-y-0' : '-translate-y-32'
                }`}
        >
            <nav className="bg-white/70 backdrop-blur-md border border-white/40 shadow-xl shadow-slate-900/5 rounded-full px-8 py-3 flex items-center justify-between w-full transition-all">
                {/* Logo */}
                <div className="flex items-center">
                    <a href="#" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-xl font-bold tracking-tight text-slate-900">
                        UrbanX
                    </a>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((item) => (
                        <a
                            key={item.name}
                            href={item.href}
                            onClick={(e) => handleScrollTo(e, item.href)}
                            className="text-sm font-medium text-slate-600 hover:text-slate-900 hover:scale-105 transition-all"
                        >
                            {item.name}
                        </a>
                    ))}
                </div>

                {/* CTA */}
                <div className="flex items-center">
                    <button
                        onClick={(e) => handleScrollTo(e, '#contact')}
                        className="bg-slate-900 text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-slate-800 transition-all active:scale-95 shadow-lg hover:shadow-xl"
                    >
                        Get Access
                    </button>
                </div>
            </nav>
        </div>
    );
};

export default Navbar;
