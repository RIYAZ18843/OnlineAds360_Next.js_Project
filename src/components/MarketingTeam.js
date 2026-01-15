import React from 'react';

const MarketingTeam = () => {
    return (
        <section className="relative bg-white py-20 overflow-hidden">
            <div className="max-w-5xl mx-auto px-4 text-center">
                {/* Team Avatars */}
                <div className="flex justify-center items-center mb-8">
                    <div className="flex -space-x-4">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="w-14 h-14 md:w-16 md:h-16 rounded-full border-4 border-white overflow-hidden bg-gray-200 shadow-xl relative first:z-10 second:z-20 third:z-30 fourth:z-40">
                                <img
                                    src={`https://i.pravatar.cc/150?u=${i + 40}`}
                                    alt="Team Member"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Headline */}
                <h2 className="text-[32px] sm:text-[42px] md:text-[56px] font-[900] leading-[1.05] mb-6 text-[#1e293b] tracking-tight">
                    Turbocharge your marketing<br className="hidden sm:block" />
                    with your own Marketing Team
                </h2>

                {/* Description */}
                <p className="text-[17px] md:text-[19px] lg:text-[21px] text-[#475569] max-w-3xl mx-auto mb-10 leading-relaxed font-medium">
                    Leverage cutting-edge AI tools combined with dedicated marketing experts who
                    understand your business. Get personalized strategies, automated campaigns,
                    and hands-on support to accelerate your growth.
                </p>

                {/* CTA Button */}
                <div className="flex justify-center">
                    <button className="w-full sm:w-auto px-12 py-[20px] bg-[#1d4ed8] text-white text-[18px] font-bold rounded-[14px] shadow-[0_20px_40px_rgba(29,78,216,0.3)] hover:bg-blue-700 transition-all hover:scale-105 active:scale-95">
                        Get Started
                    </button>
                </div>
            </div>
        </section>
    );
};

export default MarketingTeam;
