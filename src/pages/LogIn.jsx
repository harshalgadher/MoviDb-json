import React from 'react'
import { Link } from 'react-router-dom'

const LogIn = () => {
  return (
    <>
      <section className="main-banner min-h-screen flex items-center justify-center bg-gray-100">
        <div className="w-full max-w-screen-md px-4 2xl:px-0">
          <div className="mb-12 text-slate-300 ">
            <h2 className="text-5xl font-normal">Who is Watching...</h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            <Link to={'/home'} className="flex align-middle justify-center ">
                <div className="rounded-pill">
                  <img src="/profile-logo-2.jpg" alt="logo" className='rounded-2xl border-2 border-transparent hover:border-slate-300' width={'150px'} />
                  <h2 className="text-white text-center my-5 text-2xl font-extrabold underline">Admin</h2>
                </div>

            </Link>
            <Link to={'/home'} className="flex align-middle justify-center">
                <div className="rounded-pill">
                  <img src="/profile-logo.jpg" alt="logo" className='rounded-2xl border-2 border-transparent hover:border-slate-300' width={'150px'} />
                  <h2 className="text-white text-center my-5 text-2xl font-extrabold underline">children</h2>
                </div>
            </Link>           
            <Link  className="flex align-middle justify-center">
                <div className="rounded-pill">
                  <span className="flex justify-center align-middle p-12 bg-slate-300 rounded-full text-5xl"><i class="ri-add-fill"></i></span>
                  <h2 className="text-white text-center my-5 text-2xl font-extrabold underline">Add</h2>
                </div>
            </Link>           
          </div>
        </div>
      </section>
    </>
  )
}

export default LogIn