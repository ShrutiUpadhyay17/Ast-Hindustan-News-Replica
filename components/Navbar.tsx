// "use client";

// import Link from "next/link";
// import { useState } from "react";

// export default function Navbar() {
//     const [isOpen, setIsOpen] = useState(false);

//     const navLinks = [
//         { name: "Home", href: "/" },
//         { name: "Nation", href: "/nation" },
//         { name: "World", href: "/world" },
//         { name: "Cricket", href: "/cricket" },
//         { name: "Tech", href: "/tech" },
//         { name: "Auto", href: "/auto" },
//     ];

//     return (
//         <nav className="bg-red-700 text-white shadow-md sticky top-0 z-50">
//             <div className="container mx-auto px-4">
//                 <div className="flex justify-between items-center h-16">
//                     {/* Logo */}
//                     <Link href="/" className="text-2xl font-bold tracking-tight">
//                         Hindustan News Replica AST
//                     </Link>

//                     {/* Desktop Menu */}
//                     <div className="hidden md:flex space-x-6">
//                         {navLinks.map((link) => (
//                             <Link
//                                 key={link.name}
//                                 href={link.href}
//                                 className="hover:text-gray-200 transition-colors font-medium"
//                             >
//                                 {link.name}
//                             </Link>
//                         ))}
//                     </div>

//                     {/* Mobile Menu Button */}
//                     <div className="md:hidden">
//                         <button
//                             onClick={() => setIsOpen(!isOpen)}
//                             className="focus:outline-none text-white"
//                             aria-label="Toggle menu"
//                         >
//                             <svg
//                                 className="w-6 h-6"
//                                 fill="none"
//                                 stroke="currentColor"
//                                 viewBox="0 0 24 24"
//                                 xmlns="http://www.w3.org/2000/svg"
//                             >
//                                 {isOpen ? (
//                                     <path
//                                         strokeLinecap="round"
//                                         strokeLinejoin="round"
//                                         strokeWidth="2"
//                                         d="M6 18L18 6M6 6l12 12"
//                                     />
//                                 ) : (
//                                     <path
//                                         strokeLinecap="round"
//                                         strokeLinejoin="round"
//                                         strokeWidth="2"
//                                         d="M4 6h16M4 12h16M4 18h16"
//                                     />
//                                 )}
//                             </svg>
//                         </button>
//                     </div>
//                 </div>
//             </div>

//             {/* Mobile Menu Dropdown */}
//             {isOpen && (
//                 <div className="md:hidden bg-red-800">
//                     <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
//                         {navLinks.map((link) => (
//                             <Link
//                                 key={link.name}
//                                 href={link.href}
//                                 className="block px-3 py-2 rounded-md text-base font-medium hover:bg-red-600 transition-colors"
//                                 onClick={() => setIsOpen(false)}
//                             >
//                                 {link.name}
//                             </Link>
//                         ))}
//                     </div>
//                 </div>
//             )}
//         </nav>
//     );
// }

"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: "Home", nameHi: "होम", href: "/" },
        { name: "Nation", nameHi: "राज्य", href: "/nation" },
        { name: "World", nameHi: "देश", href: "/world" },
        { name: "Cricket", nameHi: "क्रिकेट", href: "/cricket" },
        { name: "Tech", nameHi: "लाइव स्कोर", href: "/tech" },
        { name: "Auto", nameHi: "मनोरंजन", href: "/auto" },
        { name: "Business", nameHi: "बिजनेस", href: "/business" },
        { name: "Career", nameHi: "करियर", href: "/career" },
        { name: "Foreign", nameHi: "विदेश", href: "/foreign" },
        { name: "Religion", nameHi: "धर्म", href: "/religion" },
        { name: "Horoscope", nameHi: "राशिफल", href: "/horoscope" },
        { name: "Lifestyle", nameHi: "लाइफस्टाइल", href: "/lifestyle" },
        { name: "Auto News", nameHi: "ऑटो", href: "/auto-section" },
        { name: "Gadgets", nameHi: "गैजेट्स", href: "/gadgets" },
    ];

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            {/* Top Bar with Logo and Actions */}
            <div className="border-b border-gray-200">
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-center h-16">
                        {/* Hamburger Menu */}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 hover:bg-gray-100 rounded-md transition-colors lg:hidden"
                            aria-label="Toggle menu"
                        >
                            <svg
                                className="w-6 h-6 text-gray-700"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                {isOpen ? (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                ) : (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                )}
                            </svg>
                        </button>

                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-red-600 rounded-md flex items-center justify-center">
                                <span className="text-white font-bold text-xl">हि</span>
                            </div>
                            <span className="text-2xl font-bold text-red-600" style={{ fontFamily: 'serif' }}>
                                हिन्दुस्तान
                            </span>
                        </Link>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-4">
                            <button className="hidden md:flex items-center gap-1 text-sm text-gray-700 hover:text-red-600 transition-colors">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <span>फोटो</span>
                            </button>
                            
                            <button className="hidden md:flex items-center gap-1 text-sm text-gray-700 hover:text-red-600 transition-colors">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                </svg>
                                <span>वीडियो</span>
                            </button>

                            <button className="hidden md:flex items-center gap-1 text-sm text-gray-700 hover:text-red-600 transition-colors">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <span>शहर चुनें</span>
                            </button>

                            <button className="hidden md:flex items-center gap-1 text-sm text-gray-700 hover:text-red-600 transition-colors">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                                </svg>
                                <span>ई-पेपर</span>
                            </button>

                            <button className="hidden md:flex items-center gap-1 text-sm text-gray-700 hover:text-red-600 transition-colors">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                                <span>साइन इन</span>
                            </button>

                            {/* Search */}
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="यहाँ लिखें"
                                    className="w-48 px-4 py-2 pr-10 rounded-full border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                />
                                <svg
                                    className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Navigation Links Bar */}
            <div className="bg-white border-b border-gray-200 hidden lg:block">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-start gap-0 overflow-x-auto">
                        {navLinks.map((link, index) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`px-4 py-3 text-gray-700 hover:text-red-600 hover:bg-gray-50 transition-colors whitespace-nowrap text-sm font-medium border-r border-gray-200 last:border-r-0 ${
                                    index === 0 ? 'text-red-600 font-semibold' : ''
                                }`}
                            >
                                {link.nameHi}
                            </Link>
                        ))}
                        <button className="px-4 py-3 text-gray-700 hover:text-red-600 hover:bg-gray-50 transition-colors text-xl font-bold">
                            •••
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <div className="lg:hidden bg-white border-b border-gray-200">
                    <div className="px-2 pt-2 pb-3 space-y-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="block px-4 py-3 rounded-md text-gray-700 hover:bg-gray-100 hover:text-red-600 transition-colors border-b border-gray-100"
                                onClick={() => setIsOpen(false)}
                            >
                                <div className="flex justify-between items-center">
                                    <span className="font-medium">{link.nameHi}</span>
                                    <span className="text-xs text-gray-500">{link.name}</span>
                                </div>
                            </Link>
                        ))}
                        
                        {/* Mobile Action Buttons */}
                        <div className="pt-3 space-y-2 border-t border-gray-200">
                            <button className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md flex items-center gap-2">
                                <span>📷</span> फोटो
                            </button>
                            <button className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md flex items-center gap-2">
                                <span>🎥</span> वीडियो
                            </button>
                            <button className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md flex items-center gap-2">
                                <span>📍</span> शहर चुनें
                            </button>
                            <button className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md flex items-center gap-2">
                                <span>📰</span> ई-पेपर
                            </button>
                            <button className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md flex items-center gap-2">
                                <span>👤</span> साइन इन
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}