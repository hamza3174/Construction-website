import React, { useState } from "react";
import { Link } from "react-scroll";
import logo from "../../../assets/footer-logo.svg";

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: "Home", to: "home" },
        { name: "About Us", to: "about" },
        { name: "Services", to: "services" },
        { name: "Project", to: "project" },
        { name: "Blog", to: "blog" },
    ];

    return (
        <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-[#0B1C39]/80 border-b border-white/10">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">

                {/* LOGO */}
                <img src={logo} alt="Company Logo" className="h-8 sm:h-10 w-auto" />

                {/* DESKTOP MENU */}
                <nav className="hidden md:flex items-center gap-8 lg:gap-10 font-medium text-white">

                    {navLinks.map((item, index) => (
                        <Link
                            key={index}
                            to={item.to}
                            smooth={true}
                            duration={500}
                            offset={-80}
                            spy={true}
                            activeClass="text-yellow-400"
                            className="cursor-pointer hover:text-yellow-400 transition"
                        >
                            {item.name}
                        </Link>
                    ))}

                    {/* Contact Button */}
                    <Link
                        to="contact"
                        smooth={true}
                        duration={500}
                        offset={-80}
                        className="bg-yellow-400 text-black font-semibold px-5 lg:px-7 py-2 lg:py-3 rounded-xl hover:bg-yellow-500 transition shadow-lg cursor-pointer"
                    >
                        Contact Us
                    </Link>
                </nav>

                {/* MOBILE BUTTON */}
                <button
                    className="md:hidden text-white text-3xl"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    ☰
                </button>
            </div>

            {/* MOBILE MENU */}
            <div
                className={`md:hidden bg-[#0B1C39] text-white transition-all duration-500 overflow-hidden ${isOpen ? "max-h-[400px] py-4" : "max-h-0"
                    }`}
            >
                <nav className="flex flex-col items-center gap-5">

                    {navLinks.map((item, index) => (
                        <Link
                            key={index}
                            to={item.to}
                            smooth={true}
                            duration={500}
                            offset={-80}
                            onClick={() => setIsOpen(false)}
                            className="cursor-pointer hover:text-yellow-400 transition"
                        >
                            {item.name}
                        </Link>
                    ))}

                    {/* Contact Button */}
                    <Link
                        to="contact"
                        smooth={true}
                        duration={500}
                        offset={-80}
                        onClick={() => setIsOpen(false)}
                        className="mt-3 bg-yellow-400 text-black font-semibold px-6 py-3 rounded-xl hover:bg-yellow-500 transition"
                    >
                        Contact Us
                    </Link>
                </nav>
            </div>
        </header>
    );
};

export default Header;