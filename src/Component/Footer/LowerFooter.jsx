import React from 'react'
import { BsTwitterX } from 'react-icons/bs'
import { FaFacebook, FaGithub, FaInstagram, FaLinkedin, FaLinkedinIn } from 'react-icons/fa'

const LowerFooter = () => {

    const year = new Date().getFullYear()

    return (
        <div className='bg-[#12223B]'>
            <hr />
            <div>
                <div className='p-3'>
                    <p className='text-center text-white text-[20px]'> Copyright &copy; {year} BuiltUp. All Rights Reserved.</p>
                </div>
            </div>
        </div>
    )
}

export default LowerFooter
