import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
    return (
        <>
            <header className="container mx-auto bg-black top-0 w-full z-30">
                <nav className="px-4 lg:px-6 py-2 pt-0">
                    <div className="flex flex-wrap justify-between items-center align-middle mx-auto max-w-screen-xl">
                        <div className=''>
                            <img src="/netflix.png" alt="" width={"150px"} />
                        </div>
                        <div className="hidden justify-between items-center w-full lg:flex lg:w-auto lg:order-1" id="mobile-menu-2">
                            <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
                                <li>
                                    <a className="cursor-pointer block py-2 pr-4 pl-3 text-white rounded bg-primary-700 lg:bg-transparent lg:text-primary-700 lg:p-0 dark:text-white" aria-current="page">Home</a>
                                </li>
                                <li>
                                    <a className="cursor-pointer block py-2 pr-4 pl-3 text-gray-400 border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 lg:hover:text-primary-700 lg:p-0 hover:text-white transition-all">Movie</a>
                                </li>
                                <li>
                                    <a className="cursor-pointer block py-2 pr-4 pl-3 text-gray-400 border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 lg:hover:text-primary-700 lg:p-0 hover:text-white transition-all">TV show</a>
                                </li>
                                <li>
                                    <a className="cursor-pointer block py-2 pr-4 pl-3 text-gray-400 border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 lg:hover:text-primary-700 lg:p-0 hover:text-white transition-all">Games</a>
                                </li>
                                <li>
                                    <a className="cursor-pointer block py-2 pr-4 pl-3 text-gray-400 border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 lg:hover:text-primary-700 lg:p-0 hover:text-white transition-all">MY List</a>
                                </li>
                            </ul>
                        </div>
                    <div className="flex items-center lg:order-2">
                        <Link to={'/addmovie'} className="cursor-pointer text-white font-bold bg-red-600 hover:bg-primary-800 focus:outline-none focus:ring-primary-300 hover:translate-x-2 transition-all rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 mr-2">Add New</Link>
                    </div>
                    </div>
                </nav>
            </header >
        </>
    )
}

export default Header;