import React from 'react'

const Footer = () => {
    return (
        <div className='bg-[#ebb65c] text-black flex flex-col justify-center items-center  w-full'>
            <div className="logo font-bold text-green-500 text-2xl">
                <span className='text-green-500'> &lt;</span>

                <span>Pass</span><span className='text-black'>Lock/&gt;</span>


            </div>
            <div className='flex justify-center items-center'> Created with <img className='w-7 mx-2' src="icons/heart.png" alt="" /> by AbdulAhad </div>
        </div>
    )
}

export default Footer