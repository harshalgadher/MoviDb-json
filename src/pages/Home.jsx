import React from 'react'
import Header from '../components/Header'
import About from './About'

const Home = () => {
  return (
    <>
    <Header />
        <section className="bg-black w-full min-h-screen">
            <div>
                <img src="/banner-img.jpg" alt="banner-img" width={"100%"} className='max-h-screen relative'/>
                <div className='top-2/4 right-52 absolute'>
                    <h2 className='text-slate-200 text-5xl font-serif mb-7'>Aladdin..</h2>
                    <p className='text-white'>Aladdin, a kind thief, woos Jasmine, <br /> the princess of Agrabah, with the help of Genie. </p>
                    <p className='text-white mb-4'> When Jafar, the grand vizier, tries to usurp the king, <br /> Jasmine, Aladdin and Genie must stop him from succeeding.</p>
                    <span className='text-white font-bold font-sans'>Release date: <span className='text-slate-400'>24 May 2019</span></span>
                    <div>
                        <button type="button" className="text-gray-900 text-lg bg-white border border-gray-300 focus:outline-none hover:bg-gray-300 font-medium rounded-lg px-4 py-2 me-2 mt-3"><i className="ri-play-fill me-2"></i>Play</button>
                        <button type="button" className="text-gray-900 text-lg bg-shad focus:outline-none font-medium rounded-lg px-4 py-2 me-2 mt-3"><i className="ri-information-line"></i> more Info</button>
                    </div>
                </div>
            </div>
        </section>
        <About />
    </>
  )
}

export default Home;