import Image from 'next/image';
import React from 'react';
import { IoIosArrowBack, IoMdSearch } from 'react-icons/io';

const page = () => {
    return (
        <div className='max-w-6xl mx-auto pt-8 '>
            <div className=' bg-gray-100 px-6 py-4 flex justify-between items-center'>
                <div>
                    <h2 className='text-3xl font-bold  pt-3 uppercase'>All Products</h2>
                    <p className=' text-xs  mb-7'>Use Search bar for find your product easily</p>
                </div>
                <div className='border py-2 px-5 rounded-none bg-white flex items-center'>
                    <input type="" name="" id="" className='rounded-none input border-none h-10 w-96 text-gray-600' placeholder='Search Products....' />
                    <span className='text-white text-2xl bg-[#DC191B] p-2'><IoMdSearch /></span>
                </div>
            </div>

            {/* products */}

            <div className='grid grid-cols-4 gap-5 my-10'>
                <div className='border p-3 text-center col-span-1 pb-6'>
                    <Image src={'/maicrophone 1.webp'} alt='' width={320} height={200}></Image>
                    <h2 className='font-bold uppercase text-sm'>Logitech Ergo K860 Wireless Gaming microphone</h2>
                    <button className='bg-[#DC191B] text-white font-medium text-md px-3 py-0 rounded-sm mt-3'>View Details</button>
                </div>
                <div className='border p-3 text-center col-span-1 pb-3'>
                    <Image src={'/maicrophone 1.webp'} alt='' width={320} height={200}></Image>
                    <h2 className='font-bold uppercase text-sm'>Logitech Ergo K860 Wireless Gaming microphone</h2>
                    <button className='bg-[#DC191B] text-white font-medium text-md px-3 py-0 rounded-sm mt-3'>View Details</button>
                </div>
                <div className='border p-3 text-center col-span-1 pb-3'>
                    <Image src={'/maicrophone 1.webp'} alt='' width={320} height={200}></Image>
                    <h2 className='font-bold uppercase text-sm'>Logitech Ergo K860 Wireless Gaming microphone</h2>
                    <button className='bg-[#DC191B] text-white font-medium text-md px-3 py-0 rounded-sm mt-3'>View Details</button>
                </div>
                <div className='border p-3 text-center col-span-1 pb-3'>
                    <Image src={'/maicrophone 1.webp'} alt='' width={320} height={200}></Image>
                    <h2 className='font-bold uppercase text-sm'>Logitech Ergo K860 Wireless Gaming microphone</h2>
                    <button className='bg-[#DC191B] text-white font-medium text-md px-3 py-0 rounded-sm mt-3'>View Details</button>
                </div>
                <div className='border p-3 text-center col-span-1 pb-6'>
                    <Image src={'/maicrophone 1.webp'} alt='' width={320} height={200}></Image>
                    <h2 className='font-bold uppercase text-sm'>Logitech Ergo K860 Wireless Gaming microphone</h2>
                    <button className='bg-[#DC191B] text-white font-medium text-md px-3 py-0 rounded-sm mt-3'>View Details</button>
                </div>
                <div className='border p-3 text-center col-span-1 pb-3'>
                    <Image src={'/maicrophone 1.webp'} alt='' width={320} height={200}></Image>
                    <h2 className='font-bold uppercase text-sm'>Logitech Ergo K860 Wireless Gaming microphone</h2>
                    <button className='bg-[#DC191B] text-white font-medium text-md px-3 py-0 rounded-sm mt-3'>View Details</button>
                </div>
                <div className='border p-3 text-center col-span-1 pb-3'>
                    <Image src={'/maicrophone 1.webp'} alt='' width={320} height={200}></Image>
                    <h2 className='font-bold uppercase text-sm'>Logitech Ergo K860 Wireless Gaming microphone</h2>
                    <button className='bg-[#DC191B] text-white font-medium text-md px-3 py-0 rounded-sm mt-3'>View Details</button>
                </div>
                <div className='border p-3 text-center col-span-1 pb-3'>
                    <Image src={'/maicrophone 1.webp'} alt='' width={320} height={200}></Image>
                    <h2 className='font-bold uppercase text-sm'>Logitech Ergo K860 Wireless Gaming microphone</h2>
                    <button className='bg-[#DC191B] text-white font-medium text-md px-3 py-0 rounded-sm mt-3'>View Details</button>
                </div>
                <div className='border p-3 text-center col-span-1 pb-6'>
                    <Image src={'/maicrophone 1.webp'} alt='' width={320} height={200}></Image>
                    <h2 className='font-bold uppercase text-sm'>Logitech Ergo K860 Wireless Gaming microphone</h2>
                    <button className='bg-[#DC191B] text-white font-medium text-md px-3 py-0 rounded-sm mt-3'>View Details</button>
                </div>
                <div className='border p-3 text-center col-span-1 pb-3'>
                    <Image src={'/maicrophone 1.webp'} alt='' width={320} height={200}></Image>
                    <h2 className='font-bold uppercase text-sm'>Logitech Ergo K860 Wireless Gaming microphone</h2>
                    <button className='bg-[#DC191B] text-white font-medium text-md px-3 py-0 rounded-sm mt-3'>View Details</button>
                </div>
            </div>

            {/* pagination */}

            <div className=' space-x-5 text-center mt-16 mb-12'>
                <span className='text-lg border-gray-600 border px-4 py-2'>1</span>
                <span className='bg-[#DC191B] text-lg border-[#DC191B] text-white border px-4 py-2'>2</span>
                <span className='text-lg border-gray-600 border px-4 py-2'>3</span>
                <span className='text-lg border-gray-600 border px-4 py-2'>4</span>
            </div>

        </div>
    );
};

export default page;