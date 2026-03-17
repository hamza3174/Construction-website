import React from "react";
import CountUp from "react-countup";

import bulb from "../../../../assets/icon-why-choose-1.svg";
import hand1 from "../../../../assets/icon-why-choose-2.svg";
import hand2 from "../../../../assets/icon-why-choose-3.svg";

import image1 from "../../../../assets/why-choose-img-1.jpg";
import image2 from "../../../../assets/why-choose-img-2.jpg";
import image3 from "../../../../assets/why-choose-img-3.jpg";

const chooseData = [
    {
        icon: bulb,
        title: "Innovation Solutions",
        image: image1,
    },
    {
        icon: hand1,
        title: "Quality Craftsmanship",
        image: image2,
    },
    {
        icon: hand2,
        title: "Expertise & Experience",
        image: image3,
    },
];

const ChooseCard = ({ icon, title }) => {
    return (
        <div className="border rounded-3xl p-8 space-y-4 hover:shadow-xl transition duration-300">
            <img src={icon} alt={title} className="w-14" />

            <h3 className="text-2xl font-semibold capitalize">{title}</h3>

            <p className="text-[#747F8A] leading-relaxed">
                Simple actions make a difference. It starts and ends with each
                employee striving to work safer every single day.
            </p>

            <hr />

            <h1 className="text-4xl font-bold text-yellow-400">
                <CountUp start={1} end={800} duration={3} suffix="+" />
            </h1>

            <p className="text-sm uppercase tracking-wide text-gray-500">
                Projects Completed
            </p>
        </div>
    );
};

const Choose = () => {
    return (
        <section className="py-20 px-6 max-w-7xl mx-auto space-y-12">

            {/* Header */}
            <div className="text-center space-y-4">
                <p className="text-yellow-400 font-bold uppercase">
                    Why Choose Us
                </p>

                <h1 className="text-5xl font-bold">
                    Why we're your best choice
                </h1>

                <p className="text-[#747F8A] max-w-3xl mx-auto">
                    Developed in close collaboration with our partners and clients,
                    combining industry knowledge, decades of experience, ingenuity
                    and adaptability to deliver excellence.
                </p>
            </div>

            {/* Grid Layout */}
            <div className="grid md:grid-cols-3 gap-8 items-center">
                {chooseData.map((item, index) => (
                    <React.Fragment key={index}>
                        <ChooseCard icon={item.icon} title={item.title} />

                        <img
                            src={item.image}
                            alt={item.title}
                            className="rounded-3xl w-full h-full object-cover"
                        />
                    </React.Fragment>
                ))}
            </div>
        </section>
    );
};

export default Choose;





