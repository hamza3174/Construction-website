import React from 'react'
import img1 from "../../../../assets/service-img-1.jpg";
import img2 from "../../../../assets/service-img-2.jpg";
import img3 from "../../../../assets/service-img-3.jpg";
import img4 from "../../../../assets/service-img-4.jpg";
import { FaRegArrowAltCircleRight } from 'react-icons/fa';
import { Link } from 'react-scroll';

const projects = [
    {
        id: 1,
        image: img1,
        name: "Building Construction",
        details: "Our post-construction services gives you peace of mind knowing that we are still here for you even after."
    },
    {
        id: 2,
        image: img2,
        name: "Architecture Design",
        details: "Our post-construction services gives you peace of mind knowing that we are still here for you even after."
    },
    {
        id: 3,
        image: img3,
        name: "Building Renovation",
        details: "Our post-construction services gives you peace of mind knowing that we are still here for you even after."
    },
    {
        id: 4,
        image: img4,
        name: "Building Maintenance",
        details: "Our post-construction services gives you peace of mind knowing that we are still here for you even after."
    },
]

const Services = () => {
    return (
        <section id='services' className='bg-[#E9F7FE] py-16 px-4 sm:px-8 lg:px-16'>

            {/* Heading */}
            <div className='text-center flex flex-col gap-6 max-w-3xl mx-auto'>
                <Link
                    to='services'
                    smooth={true}
                    duration={500}
                    className='text-yellow-400 font-bold uppercase tracking-wider'>
                    our services
                </Link>

                <h1 className='
                text-3xl
                sm:text-4xl
                md:text-5xl
                lg:text-6xl
                font-bold
                text-[#12223B]
                '>
                    Our Construction Services
                </h1>

                <p className='text-[#727F8A] text-sm sm:text-base md:text-lg'>
                    We specialize in a wide range of construction services,
                    including residential, commercial, and industrial projects.
                </p>
            </div>


            {/* Cards */}
            <div className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-4
            gap-6
            mt-14
            max-w-7xl
            mx-auto
            ">

                {projects.map((items) => (
                    <div
                        key={items.id}
                        className="relative h-[320px] rounded-3xl overflow-hidden group cursor-pointer"
                    >

                        {/* Image */}
                        <img
                            src={items.image}
                            alt={items.name}
                            className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
                        />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>

                        {/* Text */}
                        <div className="absolute inset-0 flex gap-4 flex-col justify-end p-6 text-white">

                            <h2 className="
                            text-xl
                            sm:text-2xl
                            font-semibold
                            transition-all
                            duration-500
                            translate-y-24
                            group-hover:translate-y-0
                            ">
                                {items.name}
                            </h2>

                            <div className='
                            flex flex-col gap-4
                            opacity-0
                            translate-y-10
                            group-hover:opacity-100
                            group-hover:translate-y-0
                            transition-all
                            duration-500
                            '>
                                <p className='text-sm'>
                                    {items.details}
                                </p>

                                <button className='flex gap-2 text-yellow-400 items-center text-sm font-semibold'>
                                    View More
                                    <FaRegArrowAltCircleRight />
                                </button>
                            </div>

                        </div>
                    </div>
                ))}

            </div>


            {/* Button */}
            <div className='flex justify-center mt-14'>
                <button
                    type="submit"
                    className="
                    relative overflow-hidden
                    px-7 sm:px-9
                    py-3 sm:py-4
                    font-bold
                    text-sm sm:text-base lg:text-lg
                    text-white
                    flex items-center gap-2
                    bg-yellow-400
                    rounded-2xl
                    group
                    "
                >

                    <span className="
                    absolute inset-0
                    bg-[#12223B]
                    scale-x-0
                    origin-left
                    transition-transform
                    duration-500
                    ease-in-out
                    group-hover:scale-x-100
                    "></span>

                    <span className="relative z-10 flex items-center gap-2">
                        View All Projects
                        <FaRegArrowAltCircleRight />
                    </span>

                </button>
            </div>

        </section>
    )
}

export default Services