import React, { useEffect, useState } from "react";
import { Form, Input } from "antd";
import { MdOutlineMail } from "react-icons/md";
import { LuPhoneCall } from "react-icons/lu";
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import person from "../../../../assets/contact-info-img.png";
import { Link } from "react-scroll";

const { TextArea } = Input;

const Contact = () => {

    const [form] = Form.useForm();
    const [show, setShow] = useState(false);

    useEffect(() => {
        setShow(true);
    }, []);

    const onFinish = (values) => {
        console.log("Form Values:", values);
    };

    return (
        <section
            id="contact"
            className="bg-[#E9F7FE] py-16 md:py-20 px-4 sm:px-6">

            <div
                to='contact'
                smooth={true}
                duration={500}
                className={`max-w-7xl mx-auto grid lg:grid-cols-3 gap-8 transition-all duration-1000
                ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
            `}

            >

                {/* LEFT INFO CARD */}

                <div
                    className={`bg-[#12223B] text-white rounded-3xl flex flex-col justify-between relative overflow-hidden shadow-xl
                    transition-all duration-1000 delay-200
                    ${show ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}
                `}
                >

                    <div className="space-y-12">

                        {/* Phone */}

                        <div className="group transition-all duration-300 flex items-center flex-col pt-10 text-center">

                            <LuPhoneCall
                                size={50}
                                className="text-yellow-400 mb-4 transition-transform duration-300 group-hover:scale-110"
                            />

                            <Link
                                className="text-[#A6ACB5] uppercase font-bold tracking-widest text-sm">
                                Call Support Center 24/7
                            </Link>

                            <p className="text-xl md:text-2xl font-bold mt-2 tracking-wide">
                                +1 809 120 6705
                            </p>

                        </div>


                        {/* Email */}

                        <div className="group transition-all duration-300 flex items-center flex-col text-center">

                            <MdOutlineMail
                                size={50}
                                className="text-yellow-400 mb-4 transition-transform duration-300 group-hover:scale-110"
                            />

                            <p className="text-[#A6ACB5] uppercase font-bold tracking-widest text-sm">
                                Write To Us
                            </p>

                            <p className="font-bold text-xl md:text-2xl mt-2 tracking-wide">
                                info@domain.com
                            </p>

                        </div>

                    </div>


                    {/* Image */}

                    <div className="mt-12 flex justify-center">

                        <img
                            src={person}
                            alt="Contact"
                            className="max-h-60 md:max-h-72 object-contain transition-transform duration-500 hover:scale-105"
                        />

                    </div>

                </div>



                {/* RIGHT FORM CARD */}

                <div
                    className={`lg:col-span-2 bg-white rounded-3xl p-6 sm:p-10 md:p-12 shadow-xl
                    transition-all duration-1000 delay-500
                    ${show ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}
                `}
                >

                    <div className="mb-10">

                        <p className="text-yellow-400 font-bold uppercase tracking-widest">
                            Contact Us
                        </p>

                        <h2 className="text-[#12223B] text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 leading-tight text-center sm:text-left">
                            Get in touch with us
                        </h2>

                    </div>


                    <Form
                        form={form}
                        layout="vertical"
                        onFinish={onFinish}
                        requiredMark={false}
                    >

                        <div className="grid md:grid-cols-2 gap-6">

                            <Form.Item
                                name="name"
                                rules={[{ required: true, message: "Please enter your name" }]}
                            >

                                <Input
                                    size="large"
                                    placeholder="Your Name"
                                    className="!border-0 !border-b !rounded-none focus:!shadow-none"
                                />

                            </Form.Item>


                            <Form.Item
                                name="email"
                                rules={[
                                    { required: true, message: "Please enter your email" },
                                    { type: "email", message: "Enter valid email" },
                                ]}
                            >

                                <Input
                                    size="large"
                                    placeholder="Your Email"
                                    className="!border-0 !border-b !rounded-none focus:!shadow-none"
                                />

                            </Form.Item>


                            <Form.Item name="phone">

                                <Input
                                    size="large"
                                    placeholder="Phone Number"
                                    className="!border-0 !border-b !rounded-none focus:!shadow-none"
                                />

                            </Form.Item>


                            <Form.Item name="subject">

                                <Input
                                    size="large"
                                    placeholder="Subject"
                                    className="!border-0 !border-b !rounded-none focus:!shadow-none"
                                />

                            </Form.Item>

                        </div>


                        <Form.Item
                            name="message"
                            rules={[{ required: true, message: "Please enter your message" }]}
                            className="mt-2"
                        >

                            <TextArea
                                rows={6}
                                placeholder="Write your message..."
                                className="!border-0 !border-b !rounded-none focus:!shadow-none"
                            />

                        </Form.Item>


                        {/* BUTTON */}

                        <button
                            type="submit"
                            className="relative overflow-hidden px-8 py-4 font-bold text-lg mt-8 flex items-center gap-2 text-white bg-yellow-400 rounded-2xl group"
                        >

                            {/* Sliding Background */}

                            <span className="absolute inset-0 bg-[#12223B] scale-x-0 origin-left transition-transform duration-500 ease-in-out group-hover:scale-x-100"></span>


                            {/* Button Content */}

                            <span className="relative z-10 flex items-center gap-2">
                                Submit <FaRegArrowAltCircleRight />
                            </span>

                        </button>

                    </Form>

                </div>

            </div>

        </section>
    );
};

export default Contact;