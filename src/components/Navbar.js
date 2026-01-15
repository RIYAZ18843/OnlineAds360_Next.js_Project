import Link from 'next/link';
import React from 'react';

const Navbar = () => {
    return (
        <nav className="bg-white/90 backdrop-blur-md border-b border-gray-50 fixed top-0 left-0 w-full z-50">
            <div className="flex items-center justify-between px-6 md:px-12 lg:px-20 xl:pl-[140px] xl:pr-[151px] py-4">
                {/* Logo */}
                <div className="flex items-center shrink-0">
                    <Link href="/">
                        <img
                            src="/logo.png"
                            alt="OnlineAds 360"
                            className="h-10 md:h-16 lg:h-20 w-auto object-contain"
                        />
                    </Link>
                </div>

                {/* Nav Links - Hidden on Mobile/Tablet */}
                <div className="hidden xl:flex items-center space-x-10 text-[#334155] text-[15px] font-semibold">
                    <div className="flex items-center cursor-pointer hover:text-blue-600 transition-colors text-nowrap">
                        <span>Tour Platform</span>
                        <svg className="w-4 h-4 ml-1 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                    <Link href="#" className="hover:text-blue-600 transition-colors text-nowrap">Tour by Industry</Link>
                    <div className="flex items-center cursor-pointer hover:text-blue-600 transition-colors text-nowrap">
                        <span>More</span>
                        <svg className="w-4 h-4 ml-1 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                    <Link href="#" className="hover:text-blue-600 transition-colors">Careers</Link>
                </div>

                {/* Right Side */}
                <div className="flex items-center space-x-3 md:space-x-6">
                    <div className="hidden sm:flex items-center text-[#1e293b] font-bold text-[14px] md:text-[15px] cursor-pointer hover:text-blue-700 transition-colors text-nowrap">
                        <svg className="w-4 h-4 md:w-5 md:h-5 mr-2 text-[#1d4ed8]" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                        </svg>
                        <span className="hidden md:inline">Call Us</span>
                    </div>
                    <button className="hidden md:block px-4 md:px-7 py-[8px] md:py-[10px] border border-gray-200 rounded-md text-[#1e293b] font-bold text-[14px] md:text-[15px] hover:bg-gray-50 transition-all text-nowrap">
                        Login
                    </button>
                    <button className="px-5 md:px-7 py-[8px] md:py-[10px] bg-[#1d4ed8] text-white rounded-md font-bold text-[14px] md:text-[15px] hover:bg-blue-700 transition-all shadow-sm text-nowrap">
                        Free Trial
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
