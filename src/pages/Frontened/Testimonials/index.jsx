import React, { useEffect, useState } from 'react'
import { FaStar } from 'react-icons/fa'

const testimonials = [
    {
        id: 1,
        name: "Jane Smith",
        role: "Interior Designer",
        image: "https://randomuser.me/api/portraits/women/65.jpg",
        text: "We specialize in a wide range of construction services, including residential, commercial, and industrial projects.",
    },
    {
        id: 2,
        name: "Chris Martinez",
        role: "Logistics Coordinator",
        image: "https://randomuser.me/api/portraits/men/32.jpg",
        text: "From initial design to final inspection, we work closely with our clients to understand their unique needs.",
    },
    {
        id: 3,
        name: "Alis White",
        role: "Structural Engineer",
        image: "https://randomuser.me/api/portraits/men/75.jpg",
        text: "Outstanding craftsmanship and professional service throughout the entire project lifecycle.",
    },
    {
        id: 4,
        name: "Sara Khan",
        role: "Architect",
        image: "https://randomuser.me/api/portraits/women/45.jpg",
        text: "Their team exceeded our expectations and delivered high-quality work on time.",
    }
]

const Testimonials = () => {

    const [current, setCurrent] = useState(0)
    const [itemsPerView, setItemsPerView] = useState(3)

    /* ---------- Responsive Cards Count ---------- */
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 640) setItemsPerView(1)
            else if (window.innerWidth < 1024) setItemsPerView(2)
            else setItemsPerView(3)
        }

        handleResize()
        window.addEventListener("resize", handleResize)
        return () => window.removeEventListener("resize", handleResize)
    }, [])

    /* ---------- Auto Slide ---------- */
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent(prev =>
                prev >= testimonials.length - itemsPerView
                    ? 0
                    : prev + 1
            )
        }, 4000)

        return () => clearInterval(interval)
    }, [itemsPerView])

    const translateValue = (100 / itemsPerView) * current

    return (
        <section className="py-14 md:py-20 px-4 sm:px-6">

            {/* Heading */}
            <div className="text-center max-w-3xl mx-auto">
                <p className="text-yellow-400 font-bold uppercase tracking-widest">
                    Testimonials
                </p>

                <h1 className="
                    text-3xl 
                    sm:text-4xl 
                    lg:text-5xl 
                    font-bold 
                    text-[#12223B] 
                    mt-4
                ">
                    What people are saying about us
                </h1>

                <p className="text-[#667292] mt-4 text-sm sm:text-base">
                    We specialize in a wide range of construction services,
                    including residential, commercial, and industrial projects.
                </p>
            </div>

            {/* Slider */}
            <div className="max-w-7xl mx-auto mt-12 overflow-hidden relative">

                <div
                    className="flex gap-6 transition-transform duration-700"
                    style={{
                        transform: `translateX(-${translateValue}%)`,
                    }}
                >
                    {testimonials.map(item => (
                        <div
                            key={item.id}
                            className="
                                min-w-full
                                sm:min-w-[50%]
                                lg:min-w-[33.333%]
                            "
                        >
                            <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-200 h-full flex flex-col justify-between shadow-sm hover:shadow-lg transition">

                                {/* Stars */}
                                <div className="flex text-yellow-400 mb-5">
                                    {[...Array(5)].map((_, i) => (
                                        <FaStar key={i} />
                                    ))}
                                </div>

                                {/* Text */}
                                <p className="text-gray-600 leading-relaxed mb-6 text-sm md:text-base">
                                    {item.text}
                                </p>

                                <hr className="mb-6" />

                                {/* User */}
                                <div className="flex items-center gap-4">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover"
                                    />
                                    <div>
                                        <h4 className="font-semibold text-base md:text-lg">
                                            {item.name}
                                        </h4>
                                        <p className="text-sm text-gray-500">
                                            {item.role}
                                        </p>
                                    </div>
                                </div>

                            </div>
                        </div>
                    ))}
                </div>

                {/* Dots */}
                <div className="flex justify-center mt-10 gap-3">
                    {Array.from({
                        length: testimonials.length - itemsPerView + 1
                    }).map((_, index) => (
                        <div
                            key={index}
                            onClick={() => setCurrent(index)}
                            className={`w-3 h-3 rounded-full cursor-pointer transition-all ${current === index
                                    ? "bg-yellow-400 scale-125"
                                    : "bg-gray-300"
                                }`}
                        />
                    ))}
                </div>

            </div>
        </section>
    )
}

export default Testimonials