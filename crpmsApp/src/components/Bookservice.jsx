import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Link, Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

function Bookservice() {


    return (
        <><Header />
            <div className="min-h-screen bg-[url('car1.jpg')] bg-cover bg-center flex flex-col items-center justify-center text-center px-4  text-white">


                <header className="mb-6 text-white">
                    <h1 className="text-3xl md:text-4xl font-bold mb-2">
                        🚗 Book Car Repair Services
                    </h1>
                    <p className="text-white max-w-lg">
                        Easily book repair services for your car, track progress, and manage payments in one place.
                    </p>
                </header>
                <div><span>follow steps <span className='text-xl text-amber-800'>➡️start to </span></span>
                    <Link to="/Steps">
                        <button className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded text-white font-semibold"
                        >
                            Register Car
                        </button></Link><Outlet /><br />
                    <span className='font-extrabold'>already registered? <span><Link className='text-xl text-yellow-700  underline' to="/SelectCar">Select Your Car</Link></span></span>
                </div><br /><br /><br /><br />


                <div className="mb-6">
                    <p className="text-lg text-white">
                        Follow these simple steps to get your car serviced:
                    </p>
                </div>
                <div className="mt-8 bg-gray-700 rounded-xl bg-gray-900/80  mx-auto w-full mb-8 text-center text-sm text-gray-300">

            <h3 className="font-bold text-white mb-2">
              Why Register & select your car?
            </h3>

            <ul className="space-y-1">
              <li>✔ Faster service booking</li>
              <li>✔ Track repair history</li>
              <li>✔ Manage payments easily</li>
              <li>✔ Access previous service records</li>
            </ul>

          </div>

                
             
                <Footer />
            </div>

        </>
    );
}

export default Bookservice;