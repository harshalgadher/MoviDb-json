import Header from '../components/Header'
import About from './About'
import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import { EffectCreative } from 'swiper/modules';
import { Autoplay, Pagination } from 'swiper/modules';

const Home = () => {
    return (
        <>
            <Header />
            <div>
                <Swiper
                    spaceBetween={30}
                    centeredSlides={true}
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                    }}
                    grabCursor={true}
                    loop={true}
                    effect={'creative'}
                    creativeEffect={{
                        prev: {
                            shadow: true,
                            translate: [0, 0, -400],
                        },
                        next: {
                            translate: ['100%', 0, 0],
                        },
                    }}
                    modules={[Autoplay, EffectCreative]}
                    className="mySwiper">
                    <SwiperSlide>
                    <div>
                        <div className='position-relative relative w-full h-[500px] md:h-[600px] overflow-hidden bg-black'>
                            <img src="https://image.tmdb.org/t/p/original/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg" alt="banner-img" />
                            <div className="position-absolute top-0 right-28 absolute z-10 flex items-center h-full">
                                <div className="container mx-auto px-4">
                                    <div className="max-w-2xl text-white">
                                        <h2 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
                                            Avengers : <br />Infinity War
                                        </h2>
                                        <p className="text-lg md:text-xl mb-6 drop-shadow-lg opacity-90">
                                        </p>
                                        <div className="flex gap-4">
                                            <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200">
                                                Watch Trailer
                                            </button>
                                            <button className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-black transition-all duration-200">
                                                More Info
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div>
                        <div className='position-relative relative w-full h-[500px] md:h-[600px] overflow-hidden bg-black'>
                            <img src="https://www.hollywoodreporter.com/wp-content/uploads/2020/09/Doctor-Strange-Photofest-H-2020-1601504268.jpg?w=1296&h=730&crop=1" alt="banner-img" />
                            <div className="position-absolute top-0 right-28 absolute z-10 flex items-center h-full">
                                <div className="container mx-auto px-4">
                                    <div className="max-w-2xl text-white">
                                        <h2 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
                                            Doctor strange..
                                        </h2>
                                        <p className="text-lg md:text-xl mb-6 drop-shadow-lg opacity-90">
                                        </p>
                                        <div className="flex gap-4">
                                            <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200">
                                                Watch Trailer
                                            </button>
                                            <button className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-black transition-all duration-200">
                                                More Info
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div>
                        <div className='position-relative relative w-full h-[500px] md:h-[600px] overflow-hidden bg-black'>
                            <img src="https://image.tmdb.org/t/p/original/iQFcwSGbZXMkeyKrxbPnwnRo5fl.jpg" alt="banner-img" />
                            <div className="position-absolute top-0 right-28 absolute z-10 flex items-center h-full">
                                <div className="container mx-auto px-4">
                                    <div className="max-w-2xl text-white">
                                        <h2 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
                                            Spider man
                                        </h2>
                                        <p className="text-lg md:text-xl mb-6 drop-shadow-lg opacity-90">
                                        </p>
                                        <div className="flex gap-4">
                                            <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200">
                                                Watch Trailer
                                            </button>
                                            <button className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-black transition-all duration-200">
                                                More Info
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
            </Swiper>
        </div >
            <About />
        </>
    )
}

export default Home;