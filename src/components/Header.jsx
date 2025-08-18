import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const Header = () => {
    const { pathname } = useLocation();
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
                                    <Link to={'/home'} className={`${pathname == '/home' ? " block py-2 pr-4 pl-3 text-white border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 lg:hover:text-primary-700 lg:p-0 hover:text-white transition-all  ": " block py-2 pr-4 pl-3 text-gray-400 border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0  lg:p-0  transition-all"}`} aria-current="page">Home</Link>
                                </li>
                                <li>
                                    <Link to={'/allmovies'}  className={`${pathname == '/allmovies' ? " block py-2 pr-4 pl-3 text-white border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 lg:hover:text-primary-700 lg:p-0 hover:text-white transition-all  ": " block py-2 pr-4 pl-3 text-gray-400 border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0  lg:p-0  transition-all"}`} >Movie</Link>
                                </li>
                                <li>
                                    <a  className={`${pathname == '/' ? " block py-2 pr-4 pl-3 text-white border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 lg:hover:text-primary-700 lg:p-0 hover:text-white transition-all  ": " block py-2 pr-4 pl-3 text-gray-400 border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0  lg:p-0  transition-all"}`} >TV show</a>
                                </li>
                                <li>
                                    <a  className={`${pathname == '/' ? " block py-2 pr-4 pl-3 text-white border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 lg:hover:text-primary-700 lg:p-0 hover:text-white transition-all  ": " block py-2 pr-4 pl-3 text-gray-400 border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0  lg:p-0  transition-all"}`} >Games</a>
                                </li>
                                <li>
                                    <a  className={`${pathname == '/' ? " block py-2 pr-4 pl-3 text-white border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 lg:hover:text-primary-700 lg:p-0 hover:text-white transition-all  ": " block py-2 pr-4 pl-3 text-gray-400 border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0  lg:p-0  transition-all"}`} >MY List</a>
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