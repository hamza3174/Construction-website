import React, { useEffect, useState } from "react";
import { Card } from "antd";
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import { Link } from "react-scroll";

const Blog = () => {

    const blogData = [
        {
            id: 1,
            img: "https://html.awaikenthemes.com/builtup/images/post-1.jpg",
            title: "How to Design Your Dream Home: A Step-by-Step Guide",
        },
        {
            id: 2,
            img: "https://html.awaikenthemes.com/builtup/images/post-2.jpg",
            title: "10 Essential Tips for Choosing the Right Builder",
        },
        {
            id: 3,
            img: "https://html.awaikenthemes.com/builtup/images/post-3.jpg",
            title: "The Future of Sustainable Construction Innovations",
        },
    ];

    const [show, setShow] = useState(false);

    useEffect(() => {
        setShow(true);
    }, [])

    return (
        <section id="blog" className="py-20 px-6 lg:px-20 bg-[#F8FBFF]">

            {/* Section Header */}
            <div className={`text-center max-w-3xl mx-auto mb-14
             transition-all duration-1000
            ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
            `}>
                <Link
                    to='blog'
                    smooth={true}
                    duration={500}
                    className="text-yellow-400 font-bold tracking-wider">
                    NEWS & BLOG
                </Link>
                <h2 className="text-[#12223B] text-3xl md:text-5xl font-bold mt-4">
                    Articles & Blog Posts
                </h2>
                <p className="text-[#667292] mt-4">
                    We specialize in a wide range of construction services,
                    including residential, commercial, and industrial projects.
                </p>
            </div>

            {/* Blog Cards */}
            <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8
            transition-all duration-1000
            ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
            `}>
                {blogData.map((blog) => (
                    <Card
                        hoverable
                        className="!rounded-4xl overflow-hidden shadow-md"
                        cover={
                            <img
                                src={blog.img}
                                alt={blog.title}
                                className="h-64 w-full object-cover hover:scale-110 transition-transform duration-500"
                            />
                        }
                    >
                        <h3 className="text-xl font-bold text-[#12223B] mb-4">
                            {blog.title}
                        </h3>

                        <button className="group flex items-center gap-2 font-semibold text-yellow-500">
                            <span className="relative text-[20px]">
                                Read More
                                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-yellow-500 transition-all duration-300 group-hover:w-full"></span>
                            </span>
                            <FaRegArrowAltCircleRight
                                className="transition-transform duration-300 group-hover:translate-x-1"
                                size={20} />
                        </button>
                    </Card>
                ))}
            </div>
        </section>
    );
};

export default Blog;