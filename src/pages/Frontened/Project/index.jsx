import React from 'react'
import img1 from "../../../../assets/our-project-1.jpg";
import img2 from "../../../../assets/our-project-2.jpg";
import img3 from "../../../../assets/our-project-3.jpg";
import img4 from "../../../../assets/our-project-4.jpg";
import girl from "../../../../assets/cta-box-img.png";
import { FaRegArrowAltCircleRight } from 'react-icons/fa';
import { Link } from 'react-scroll';

const projects = [
    {
        id: 1,
        image: img1,
        name: "Aspen Heights",
        details: "Our post-construction services gives you peace of mind knowing that we are still here for you even after."
    },
    {
        id: 2,
        image: img2,
        name: "forest hill towers",
        details: "Our post-construction services gives you peace of mind knowing that we are still here for you even after."
    },
    {
        id: 3,
        image: img3,
        name: "bayside residences",
        details: "Our post-construction services gives you peace of mind knowing that we are still here for you even after."
    },
    {
        id: 4,
        image: img4,
        name: "parkview plaza",
        details: "Our post-construction services gives you peace of mind knowing that we are still here for you even after."
    },
]

const Project = () => {
    return (
        <div id='project'>

            <div className='bg-[#E9F7FE]  p-10'>
                <div className='text-center flex flex-col gap-7'>
                    <Link
                        to='project'
                        smooth={true}
                        duration={500}
                        className='text-yellow-400 font-bold uppercase'>our projects</Link>
                    <h1 className='text-6xl font-bold text-[#12223B]'>Explore our diverse range of projects</h1>
                    <p className='text-[#727F8A]'>We specialize in a wide range of construction services, including residential, commercial, and <br /> industrial projects.</p>
                </div>

                <div className="flex gap-6 justify-center flex-wrap mt-10">
                    {projects.map((items) => (
                        <div
                            key={items.id}
                            className="relative w-[260px] h-[320px] rounded-3xl overflow-hidden group cursor-pointer"
                        >
                            {/* Image */}
                            <img
                                src={items.image}
                                alt={items.name}
                                className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
                            />

                            {/* Dark Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>

                            {/* Text */}
                            <div className="absolute inset-0 flex gap-5 flex-col justify-end p-6 text-white">
                                <h1 className=" text-3xl font-semibold transition-all duration-500 translate-y-36
                           group-hover:translate-y-0">
                                    {items.name}
                                </h1>

                                <div className='flex flex-col gap-5 opacity-0 translate-y-10
                            group-hover:opacity-100
                            group-hover:translate-y-0
                            transition-all duration-500'>
                                    <p>{items.details}</p>
                                    <button className='flex gap-1 text-yellow-400 items-center text-[18px]'>
                                        View More
                                        <span>
                                            <FaRegArrowAltCircleRight />
                                        </span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className=' flex justify-center'>
                    <button
                        type="submit"
                        className="relative overflow-hidden px-9 py-5 font-bold text-[20px] mt-15 gap-2 text-white flex items-center bg-yellow-400 rounded-2xl group"
                    >
                        {/* Sliding Background */}
                        <span className="absolute inset-0 bg-[#12223B] scale-x-0 origin-left transition-transform duration-500 ease-in-out group-hover:scale-x-100"></span>

                        {/* Button Content */}
                        <span className="relative z-10 flex items-center gap-2">
                            View All Projects <FaRegArrowAltCircleRight />
                        </span>
                    </button>
                </div>
            </div>

            <div className="bg-[#12223B] flex items-center justify-between px-16 pt-20">

                {/* LEFT CONTENT */}
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-16">

                        {/* LEFT CONTENT */}
                        <div className="flex flex-col gap-6 items-center lg:items-start text-center lg:text-left max-w-xl">

                            <h1 className="
                text-3xl
                sm:text-4xl
                md:text-5xl
                lg:text-6xl
                text-white
                font-bold
                leading-tight
            ">
                                Let's build something <br className="hidden sm:block" />
                                great together!
                            </h1>

                            <p className="
                text-white/90
                text-sm
                sm:text-base
                md:text-lg
                max-w-lg
            ">
                                Don't wait any longer to bring your construction dreams to life.
                                Partner with Builtup and experience unparalleled service and quality.
                            </p>

                            {/* BUTTON */}
                            <button
                                type="submit"
                                className="
                    relative overflow-hidden
                    px-6 sm:px-8 lg:px-9
                    py-3 sm:py-4 lg:py-5
                    font-bold
                    text-sm sm:text-base lg:text-[20px]
                    text-white
                    flex items-center gap-2
                    bg-yellow-400
                    rounded-2xl
                    group
                    border-2 border-transparent
                    hover:border-white
                    transition-all duration-300
                "
                            >
                                {/* Sliding Background */}
                                <span
                                    className="
                        absolute inset-0 bg-[#12223B]
                        scale-x-0 origin-left
                        transition-transform duration-500 ease-in-out
                        group-hover:scale-x-100
                    "
                                ></span>

                                {/* Button Content */}
                                <span className="relative z-10 flex items-center gap-2">
                                    Get Free Quote <FaRegArrowAltCircleRight />
                                </span>
                            </button>
                        </div>

                        {/* RIGHT IMAGE */}
                        <div className="flex justify-center lg:justify-end w-full">
                            <img
                                src={girl}
                                alt="construction"
                                className="
                    w-[260px]
                    sm:w-[320px]
                    md:w-[380px]
                    lg:w-[420px]
                    xl:w-[480px]
                    object-contain
                "
                            />
                        </div>

                    </div>
                </div>

            </div>
        </div>
    )
}

export default Project
