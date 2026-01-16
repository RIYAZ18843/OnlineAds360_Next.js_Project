"use client";

import Link from 'next/link';
import React, { useState } from 'react';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="bg-white fixed top-0 left-0 w-full z-50 border-b border-gray-100 shadow-sm">
            <div className="flex items-center justify-between px-6 md:px-12 lg:px-20 xl:pl-[140px] xl:pr-[151px] py-4 h-[72px] md:h-[110px]">
                {/* Logo */}
                <div className="flex items-center shrink-0">
                    <Link href="/">
                        <img
                            src="/logo.png"
                            alt="OnlineAds 360"
                            className="h-12 md:h-[80px] lg:h-[90px] w-auto object-contain"
                        />
                    </Link>
                </div>

                {/* Desktop Nav Links */}
                <div className="hidden xl:flex items-center space-x-8 text-[#1e293b] text-[15px] font-bold">
                    <div className="flex items-center cursor-pointer hover:text-blue-600 transition-colors">
                        <span>Tour Platform</span>
                        <svg className="w-4 h-4 ml-1 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                    <Link href="#" className="hover:text-blue-600 transition-colors">Tour by Industry</Link>
                    <div className="flex items-center cursor-pointer hover:text-blue-600 transition-colors">
                        <span>More</span>
                        <svg className="w-4 h-4 ml-1 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                    <Link href="#" className="hover:text-blue-600 transition-colors">Careers</Link>
                </div>

                {/* Right Side / Desktop Buttons */}
                <div className="flex items-center space-x-3 md:space-x-8">
                    <div className="hidden lg:flex items-center text-[#1e293b] font-bold text-[15px] cursor-pointer hover:text-blue-700 transition-colors">
                        <svg className="w-5 h-5 mr-1 text-[#1d4ed8]" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                        </svg>
                        <span>Call Us</span>
                    </div>
                    <button className="hidden sm:block px-5 md:px-8 py-[10px] md:py-[12px] border border-gray-200 rounded-md text-[#1e293b] font-bold text-[15px] hover:bg-gray-50 transition-all">
                        Login
                    </button>
                    <button className="px-4 md:px-8 py-[8px] md:py-[12px] bg-[#1d4ed8] text-white rounded-md font-bold text-[14px] md:text-[15px] hover:bg-blue-700 transition-all shadow-md whitespace-nowrap">
                        Plans & Pricing
                    </button>

                    {/* Hamburger Menu Icon (Mobile/Tablet) */}
                    <button
                        className="xl:hidden p-2 text-[#1e293b] hover:bg-gray-100 rounded-md transition-colors"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? (
                            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16m-7 6h7" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile/Tablet Dropdown Menu */}
            {isMenuOpen && (
                <div className="xl:hidden bg-white border-t border-gray-100 absolute w-full left-0 top-full shadow-xl animate-in slide-in-from-top duration-300">
                    <div className="flex flex-col p-6 space-y-4 text-[#1e293b] font-bold text-[16px]">
                        <Link href="#" className="flex items-center justify-between py-2 border-b border-gray-50">
                            Tour Platform
                            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                            </svg>
                        </Link>
                        <Link href="#" className="py-2 border-b border-gray-50">Tour by Industry</Link>
                        <Link href="#" className="flex items-center justify-between py-2 border-b border-gray-50">
                            More
                            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                            </svg>
                        </Link>
                        <Link href="#" className="py-2 border-b border-gray-50">Careers</Link>
                        <div className="pt-4 flex flex-col space-y-3">
                            <button className="sm:hidden px-8 py-4 border-2 border-gray-100 rounded-lg text-[#1e293b] font-extrabold shadow-sm bg-gray-50">
                                Login
                            </button>
                            <div className="flex items-center justify-center p-4 bg-blue-50/50 rounded-lg text-[#1d4ed8] font-bold">
                                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                </svg>
                                Call Us: (888) 123-4567
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
