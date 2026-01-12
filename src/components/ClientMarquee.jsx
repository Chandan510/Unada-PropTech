import React from 'react';

const ClientMarquee = () => {
    const clients = [
        "Vanguard Properties",
        "Prestige Estates",
        "Vertex Global",
        "Summit Realty",
        "Beacon Homes",
        "Apex Developers",
        "Meridian Spaces",
        "Compass Real Estate",
        "Sotheby's International",
        "CBRE Group",
        "JLL Partners",
        "Savills",
        "Cushman & Wakefield",
        "Keller Williams"
    ];

    // Duplicating the list to ensure seamless infinite scrolling
    const allClients = [...clients, ...clients];

    return (
        <section className="py-10 bg-white border-y border-slate-100 overflow-hidden relative">
            {/* Gradient Blur Overlay - Left */}
            <div className="absolute top-0 left-0 h-full w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />

            {/* Gradient Blur Overlay - Right */}
            <div className="absolute top-0 right-0 h-full w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

            <div className="flex animate-marquee whitespace-nowrap">
                {allClients.map((client, index) => (
                    <div key={index} className="mx-8 flex items-center justify-center opacity-50 hover:opacity-100 transition-opacity duration-300">
                        <span className="text-xl md:text-2xl font-semibold text-slate-800 tracking-tight">
                            {client}
                        </span>
                        {/* Placeholder for actual logos, using text for now as requested/efficient */}
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ClientMarquee;
