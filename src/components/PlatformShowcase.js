import React from 'react';

const PlatformShowcase = () => {
    return (
        <section className="relative bg-white pt-10 md:pt-0 pb-0 overflow-visible">
            <div className="max-w-7xl mx-auto px-6 relative flex justify-center">
                {/* Background Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[800px] h-[300px] md:h-[800px] bg-blue-100/20 blur-[60px] md:blur-[120px] rounded-full -z-10"></div>

                <div className="relative w-full flex flex-col lg:flex-row items-center lg:items-end justify-center gap-0">
                    {/* Dashboard Mockup - Pull down slightly to touch bottom if needed, or just let it stack */}
                    <div className="w-full lg:w-[65%] relative z-10 transition-transform duration-700 hover:scale-[1.005]">
                        <img
                            src="/dashboard-mockup.png"
                            alt="OnlineAds 360 Dashboard"
                            className="w-full h-auto lg:h-[650px] object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.08)] rounded-2xl md:rounded-3xl translate-y-2"
                        />
                    </div>

                    {/* Man Illustration */}
                    <div className="w-[80%] sm:w-[60%] lg:w-[45%] relative z-20 flex justify-center lg:justify-start lg:ml-[-20%] transition-transform duration-700 hover:translate-x-1 mt-[-40px] md:mt-[-60px] lg:mt-0">
                        <img
                            src="/hero-man.png"
                            alt="Professional Illustration"
                            className="w-full h-auto lg:h-[750px] object-contain drop-shadow-2xl"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PlatformShowcase;
