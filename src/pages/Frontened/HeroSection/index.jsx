import React from "react";
import heroImg from "../../../../assets/our-project-2.jpg";
import { Link } from "react-scroll";

const ConstructionHero = () => {
    return (
        <section
            id="home"
            className="relative min-h-[90vh] lg:min-h-screen bg-cover bg-center flex items-center"
            style={{ backgroundImage: `url(${heroImg})` }}
        >
            {/* Overlay */}
            <div className="absolute inset-0 bg-[#0B1C39]/80"></div>

            {/* Content */}
            <div className="relative z-10 w-full max-w-7xl mx-auto 
                px-4 sm:px-6 lg:px-8
                py-16 lg:py-0
                grid lg:grid-cols-2 gap-12 items-center text-white">

                {/* LEFT CONTENT */}
                <div className="text-center lg:text-left">

                    <Link
                        to='home'
                        smooth={true}
                        duration={500}
                        className="text-yellow-400 font-semibold tracking-widest mb-4 text-sm sm:text-base">
                        TRUSTED CONSTRUCTION COMPANY
                    </Link>

                    <h1 className="
                        text-3xl
                        sm:text-4xl
                        md:text-5xl
                        lg:text-6xl
                        font-bold leading-tight
                    ">
                        Building Strong Foundations
                        <span className="text-yellow-400 block sm:inline">
                            {" "}For The Future
                        </span>
                    </h1>

                    <p className="mt-6 text-gray-300 text-base sm:text-lg max-w-xl mx-auto lg:mx-0">
                        We deliver high-quality construction solutions with precision,
                        innovation, and commitment. Turning your vision into lasting
                        structures.
                    </p>

                    {/* Buttons */}
                    <div className="
                        flex flex-col sm:flex-row
                        gap-4
                        mt-8
                        justify-center lg:justify-start
                    ">
                        <button className="bg-yellow-400 text-black font-semibold px-6 sm:px-7 py-3 sm:py-4 rounded-xl hover:bg-yellow-500 transition-all duration-300">
                            Get Free Quote
                        </button>

                        <button className="border border-white px-6 sm:px-7 py-3 sm:py-4 rounded-xl hover:bg-white hover:text-black transition-all duration-300">
                            Our Projects
                        </button>
                    </div>
                </div>

                {/* RIGHT SIDE STATS CARD */}
                <div className="
                    bg-white/10 backdrop-blur-md
                    p-6 sm:p-8
                    rounded-2xl
                    border border-white/20
                    shadow-xl
                    max-w-md
                    mx-auto
                    lg:mx-0
                ">

                    <div className="grid grid-cols-2 gap-6 sm:gap-8 text-center">

                        <div>
                            <h2 className="text-3xl sm:text-4xl font-bold text-yellow-400">15+</h2>
                            <p className="text-gray-200 mt-2 text-sm sm:text-base">
                                Years Experience
                            </p>
                        </div>

                        <div>
                            <h2 className="text-3xl sm:text-4xl font-bold text-yellow-400">350+</h2>
                            <p className="text-gray-200 mt-2 text-sm sm:text-base">
                                Projects Completed
                            </p>
                        </div>

                        <div>
                            <h2 className="text-3xl sm:text-4xl font-bold text-yellow-400">120+</h2>
                            <p className="text-gray-200 mt-2 text-sm sm:text-base">
                                Expert Workers
                            </p>
                        </div>

                        <div>
                            <h2 className="text-3xl sm:text-4xl font-bold text-yellow-400">98%</h2>
                            <p className="text-gray-200 mt-2 text-sm sm:text-base">
                                Client Satisfaction
                            </p>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
};

export default ConstructionHero;