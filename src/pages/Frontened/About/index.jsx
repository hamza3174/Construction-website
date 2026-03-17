import React from "react";
import people from "../../../../assets/about-us-img.png";
import { GoDotFill } from "react-icons/go";
import { FiPhoneCall } from "react-icons/fi";
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import { Link } from "react-scroll";

const About = () => {
    return (
        <section className="py-24 px-6 bg-white">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

                {/* Image Section */}
                <div className="relative flex justify-center">

                    {/* Background Shape */}
                    <div className="absolute -left-6 -top-6 w-64 h-64 bg-yellow-400 rounded-3xl opacity-20 blur-2xl"></div>

                    <img
                        src={people}
                        alt="About company"
                        className="relative max-w-md w-full rounded-2xl shadow-2xl transition-transform duration-500 hover:scale-105"
                    />

                </div>

                {/* Content Section */}
                <div id="about" className="space-y-8">

                    {/* Heading */}
                    <div className="space-y-4">
                        <Link
                            to='about'
                            smooth={true}
                            duration={500}
                            className="font-bold text-yellow-500 uppercase tracking-widest">
                            About Us
                        </Link>

                        <h1 className="text-4xl lg:text-5xl font-bold text-[#12223B] leading-tight">
                            Crafting structures <br />
                            that last a lifetime
                        </h1>

                        <p className="text-[#667292] leading-relaxed max-w-lg">
                            Crafting structures that last a lifetime requires a holistic
                            approach that integrates advanced materials, resilient design,
                            regular maintenance, and sustainability practices.
                        </p>
                    </div>

                    {/* Features */}
                    <div className="grid sm:grid-cols-2 gap-4">

                        <div className="flex items-center gap-3 bg-[#E9F7FE] p-4 rounded-xl hover:shadow-md transition">
                            <GoDotFill className="text-yellow-400 text-xl" />
                            <span className="font-medium text-[#12223B]">
                                Comprehensive Services
                            </span>
                        </div>

                        <div className="flex items-center gap-3 bg-[#E9F7FE] p-4 rounded-xl hover:shadow-md transition">
                            <GoDotFill className="text-yellow-400 text-xl" />
                            <span className="font-medium text-[#12223B]">
                                Advanced Technology
                            </span>
                        </div>

                        <div className="flex items-center gap-3 bg-[#E9F7FE] p-4 rounded-xl hover:shadow-md transition">
                            <GoDotFill className="text-yellow-400 text-xl" />
                            <span className="font-medium text-[#12223B]">
                                Transparent Communication
                            </span>
                        </div>

                    </div>

                    {/* CTA Section */}
                    <div className="flex flex-wrap items-center gap-8 pt-4">

                        {/* Button */}
                        <button
                            type="button"
                            className="relative overflow-hidden px-8 py-4 font-semibold text-lg text-white flex items-center gap-2 bg-yellow-400 rounded-xl group shadow-lg"
                        >
                            <span className="absolute inset-0 bg-[#12223B] scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100"></span>

                            <span className="relative z-10 flex items-center gap-2">
                                Get Free Quote
                                <FaRegArrowAltCircleRight className="group-hover:translate-x-1 transition" />
                            </span>
                        </button>

                        {/* Phone Card */}
                        <div className="flex items-center gap-4 bg-white shadow-md px-5 py-3 rounded-xl">

                            <div className="bg-yellow-100 p-3 rounded-full">
                                <FiPhoneCall className="text-yellow-500 text-2xl" />
                            </div>

                            <div className="flex flex-col">
                                <span className="text-sm text-[#667292]">
                                    Call support center 24/7
                                </span>

                                <span className="text-lg font-bold text-[#12223B]">
                                    +1 809 120 6705
                                </span>
                            </div>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
};

export default About;