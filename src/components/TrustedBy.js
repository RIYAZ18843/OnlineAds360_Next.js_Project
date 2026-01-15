import React from 'react';

const TrustedBy = () => {
    const avatars = [1, 2, 3, 4, 5];

    return (
        <section className="bg-[#111827] pt-32 pb-8 md:pt-40 md:pb-10 overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 xl:px-[140px]">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-0">

                    {/* Left: Avatars and Text */}
                    <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
                        {/* Avatar Group */}
                        <div className="flex -space-x-3">
                            {avatars.map((i) => (
                                <div key={i} className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-[#111827] overflow-hidden bg-gray-800">
                                    <img
                                        src={`https://i.pravatar.cc/100?u=${i + 20}`}
                                        alt="Client"
                                        className="w-full h-full object-cover grayscale opacity-80"
                                    />
                                </div>
                            ))}
                        </div>

                        {/* Text Content */}
                        <p className="text-white text-[15px] md:text-[16px] font-medium text-center md:text-left leading-relaxed">
                            Trusted by <span className="text-[#3b82f6] font-bold">15,000+ businesses</span> worldwide to manage and grow their operations
                        </p>
                    </div>

                    {/* Right: Link */}
                    <div className="flex items-center">
                        <a href="#" className="text-[#3fb9ff] text-[15px] md:text-[16px] font-semibold flex items-center hover:underline transition-all">
                            Tour by Industry
                            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                            </svg>
                        </a>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default TrustedBy;
