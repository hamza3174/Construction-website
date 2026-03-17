import React from 'react'
import { IoIosCall } from 'react-icons/io'
import { IoLocationSharp } from 'react-icons/io5'
import { MdOutlineMail } from 'react-icons/md'
import { FaRegArrowAltCircleRight } from 'react-icons/fa'
import logo from "../../../assets/footer-logo.svg";

const MainFooter = () => {
    return (
        <footer className="bg-[#12223B] py-12">
            <div className="container mx-auto px-5 md:px-10 lg:px-14">

                {/* GRID */}
                <div className="
                    grid 
                    grid-cols-1 
                    sm:grid-cols-2 
                    lg:grid-cols-4 
                    gap-10
                ">

                    {/* LOGO + ABOUT */}
                    <div>
                        <img src={logo} alt="logo" className="w-40" />

                        <p className="text-white mt-5 text-sm md:text-base leading-relaxed">
                            Lorem ipsum dolor sit amet, consectetur adipisicing elit,
                            sed do eiusmod tempor incididunt ut.
                        </p>
                    </div>

                    {/* SERVICES */}
                    <div className="text-white">
                        <h3 className="text-yellow-400 font-bold text-lg md:text-xl">
                            Our Services
                        </h3>

                        <ul className="flex flex-col gap-3 mt-4 text-sm md:text-base">
                            {[
                                "Building Construction",
                                "Architecture Design",
                                "Building Renovation",
                                "Flooring & Roofing",
                                "Building Maintenance",
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-2 group cursor-pointer">
                                    <FaRegArrowAltCircleRight className="text-yellow-400 group-hover:text-white transition" />
                                    <span className="group-hover:text-yellow-400 transition">
                                        {item}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* COMPANY */}
                    <div className="text-white">
                        <h3 className="text-yellow-400 font-bold text-lg md:text-xl">
                            Company
                        </h3>

                        <ul className="flex flex-col gap-3 mt-4 text-sm md:text-base">
                            {[
                                "About Us",
                                "Contact Us",
                                "Privacy Policy",
                                "Orders & Returns",
                                "Terms & Conditions",
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-2 group cursor-pointer">
                                    <FaRegArrowAltCircleRight className="text-yellow-400 group-hover:text-white transition" />
                                    <span className="group-hover:text-yellow-400 transition">
                                        {item}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* CONTACT */}
                    <div className="text-white">
                        <h3 className="text-yellow-400 font-bold text-lg md:text-xl">
                            Contact
                        </h3>

                        <div className="flex flex-col gap-4 mt-4 text-sm md:text-base">

                            <div className="flex items-start gap-2">
                                <IoLocationSharp className="text-yellow-400 mt-1" size={22} />
                                <p>1734 Stonecoal Road</p>
                            </div>

                            <div className="flex items-start gap-2">
                                <IoIosCall className="text-yellow-400 mt-1" size={22} />
                                <p>+92 300 0000000</p>
                            </div>

                            <div className="flex items-start gap-2">
                                <MdOutlineMail className="text-yellow-400 mt-1" size={22} />
                                <p>email@email.com</p>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </footer>
    )
}

export default MainFooter