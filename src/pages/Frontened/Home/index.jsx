import React from 'react'
import Contant from '../Contant'
import Blog from '../Blog'
import FAQS from '../FAQS'
import Testimonials from '../Testimonials'
import Project from '../Project'
import Services from '../Services'
import Choose from '../Choose'
import About from '../About'
import HeroSection from '../HeroSection'

const Home = () => {
    return (
        <div>
            <HeroSection />
            <About />
            <Services />
            <Choose />
            <Project />
            <Testimonials />
            <FAQS />
            <Blog />
            <Contant />
        </div>
    )
}

export default Home
