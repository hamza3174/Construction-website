import React, { useState } from "react";
import fAQS1 from "../../../../assets/our-faqs-img-1.jpg";
import FAQS2 from "../../../../assets/our-faqs-img-2.jpg";
import FAQS3 from "../../../../assets/our-faqs-img-3.jpg";
import FAQS4 from "../../../../assets/our-faqs-img-4.jpg";
import logo from "../../../../assets/icon-faq-bulitup.svg";
import { FaChevronDown } from "react-icons/fa";

const FAQS = () => {
    const [active, setActive] = useState(1);

    const toggle = (index) => {
        setActive((prev) => (prev === index ? null : index));
    };

    return (
        <div className="bg-[#E9F7FE] px-4 py-12 md:px-10 lg:px-20 lg:py-20">

            {/* Heading */}
            <div className="text-center flex flex-col gap-4 max-w-3xl mx-auto">
                <p className="text-yellow-400 font-bold tracking-wide">FAQS</p>

                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#12223B] leading-tight">
                    Got questions? we've got answers
                </h1>

                <p className="text-[#667282] text-sm md:text-base">
                    We specialize in a wide range of construction services, including
                    residential, commercial, and industrial projects.
                </p>
            </div>

            {/* Main Layout */}
            <div className="flex flex-col lg:flex-row mt-12 gap-10 lg:gap-16 items-center">

                {/* Images Section */}
                <div className="relative w-full lg:w-1/2">
                    <div className="grid grid-cols-2 gap-4 md:gap-6">
                        <img src={fAQS1} className="rounded-2xl w-full h-full object-cover" />
                        <img src={FAQS2} className="rounded-2xl mt-6 md:mt-12 w-full h-full object-cover" />
                        <img src={FAQS3} className="rounded-2xl w-full h-full object-cover" />
                        <img src={FAQS4} className="rounded-2xl w-full h-full object-cover" />
                    </div>

                    {/* Center Logo */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-white w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full flex items-center justify-center shadow-lg">
                            <img src={logo} alt="" className="w-8 md:w-10" />
                        </div>
                    </div>
                </div>

                {/* FAQ Section */}
                <div className="w-full lg:w-1/2 space-y-4">

                    {[1, 2, 3, 4].map((item) => {
                        const questions = [
                            "Do you offer a free, no obligation quotation?",
                            "What services do you offer?",
                            "What types of projects do you specialize in?",
                            "How do I start a project with your company?",
                        ];

                        const answers = [
                            "Our post-construction services gives you peace of mind knowing that we are still here for you even after.",
                            "We offer residential, commercial, and industrial construction services tailored to your needs.",
                            "We specialize in modern homes, office buildings, and industrial facilities with high-quality standards.",
                            "Simply contact us for a free consultation and we will guide you through the complete process.",
                        ];

                        return (
                            <div key={item} className="rounded-xl overflow-hidden bg-white">
                                <button
                                    onClick={() => toggle(item)}
                                    className="w-full flex justify-between items-center p-4 md:p-6 bg-[#E9F7FE] font-semibold text-base md:text-lg"
                                >
                                    <p className={active === item ? "text-yellow-400" : "text-black"}>
                                        {questions[item - 1]}
                                    </p>

                                    <FaChevronDown
                                        className={`transition-transform duration-300 ${active === item ? "rotate-180" : ""
                                            }`}
                                    />
                                </button>

                                <div
                                    className={`overflow-hidden transition-all duration-500 ${active === item
                                            ? "max-h-40 p-4 border-t"
                                            : "max-h-0"
                                        }`}
                                >
                                    <p className="text-gray-600 text-sm md:text-base">
                                        {answers[item - 1]}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default FAQS;