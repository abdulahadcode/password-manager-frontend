import React from 'react'


const Navbar = ({ isLoggedIn, logout }) => {
    return (
        <nav className='bg-[#ebb65c] text-white '>
            <div className="mycontainer flex justify-between items-center px-4 py-5 h-14">

                <div className="logo font-bold text-green-500 text-2xl">
                    <span className='text-green-500'> &lt;</span>

                    <span>Pass</span><span className='text-black'>Lock/&gt;</span>


                </div>
                {/* <ul>

                    <li className='flex gap-4 '>
                        <a className='hover:font-bold' href='/'>Home</a>
                        <a className='hover:font-bold' href='#'>About</a>
                        <a className='hover:font-bold' href='#'>Contact</a>
                    </li>
                </ul> */}
                <button className='text-[#000000] bg-green-500 my-5 mx-2 rounded-full flex  justify-between items-center ring-black ring-1'>
                    {/* <img className='invert  w-10 p-1' src="/icons/github.svg" alt="github logo" /> */}
                    <span onClick={logout} className='font-bold text-lg px-3 py-2' >Log out</span>

                </button>
            </div>
        </nav>
    )
}

export default Navbar