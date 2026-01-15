import React from 'react';

const AiDiscovery = () => {
    return (
        <section className="bg-[#f8fafc] py-12 md:py-20 overflow-hidden">
            <div className="container mx-auto px-4">
                {/* Headline */}
                <div className="text-center max-w-4xl mx-auto mb-12 md:mb-16">
                    <h2 className="text-[32px] sm:text-[42px] md:text-[56px] font-extrabold text-[#111827] leading-tight mb-4 px-2">
                        Get discovered on the top AI platforms like <span className="text-[#2563eb] border-b-4 border-[#2563eb]">ChatGPT</span>
                    </h2>
                </div>

                {/* Central Graphic - div (51).png as requested */}
                <div className="flex justify-center mb-12 md:mb-16 px-4">
                    <img
                        src="/div (51).png"
                        alt="AI Discovery Process Visualization"
                        className="w-full max-w-6xl h-auto"
                    />
                </div>

                {/* Sub-headline */}
                <div className="text-center max-w-4xl mx-auto mb-10 md:mb-12">
                    <p className="text-[17px] md:text-[20px] text-[#4b5563] font-medium leading-relaxed px-4">
                        Optimize for the future of AI-driven search. <span className="font-bold text-[#111827]">OnlineAds360</span> automatically helps your business get found in AI-generated responses by:
                    </p>
                </div>

                {/* Feature Cards (Text below image) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto mb-12 md:mb-16 px-4">
                    {/* Card 1 */}
                    <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center h-auto md:h-full justify-center">
                        <p className="text-[#374151] font-semibold text-[16px] md:text-[17px] leading-relaxed">
                            Keeping your business information consistent and up to date across the web
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center h-auto md:h-full justify-center">
                        <p className="text-[#374151] font-semibold text-[16px] md:text-[17px] leading-relaxed">
                            Adding schema markup to your website for better search and AI visibility
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center h-auto md:h-full justify-center">
                        <p className="text-[#374151] font-semibold text-[16px] md:text-[17px] leading-relaxed">
                            Claiming and optimizing your business listings across top directories
                        </p>
                    </div>
                </div>

                {/* CTA Button */}
                <div className="flex justify-center px-6">
                    <button className="w-full sm:w-auto bg-[#2563eb] text-white text-[16px] font-black px-12 py-4.5 rounded-[12px] shadow-xl hover:bg-blue-700 transition-all hover:translate-y-[-2px]">
                        Plans & Pricing
                    </button>
                </div>

            </div>
        </section>
    );
};

export default AiDiscovery;
