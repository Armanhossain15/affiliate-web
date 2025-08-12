import React from 'react';
import { IoMdSearch } from "react-icons/io";

const HomePage = () => {
    return (
        <div className='text-center bg-black text-white py-20 font-[roboto_condensed]'>
            <h1 className='text-5xl font-bold mb-4 
'>Grab The Most Useful And Viral  <br/><span className='text-[#DC191B]'>Amazon</span> Products</h1>
            <span className='border py-2 px-5 mt-5 rounded-md bg-white '>
                <input type="" name="" id="" className='input h-10 w-96 text-gray-600' placeholder='Search Products....'  />
                <button className='text-black text-xl '><IoMdSearch /></button>
            </span>
        </div>
    );
};

export default HomePage;