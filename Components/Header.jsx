import Link from 'next/link';
import React from 'react';

const Header = () => {
    return (
        <div className='bg-black '>
            <div className='flex justify-between items-center py-6 max-w-6xl mx-auto'>
                <div >
                    <h1 className='text-3xl font-bold text-white'>
                        <span className='bg-[#DC191B] text-white px-3'>DEVICE</span> DOK
                    </h1>
                </div>
                <div className='flex justify-center items-center text-white gap-x-14 text-lg'>
                    <Link href={'/'}>Home</Link>
                    <Link href={'/products'}>Products</Link>
                    <Link href={'/blogs'}>Blogs</Link>
                    <Link href={'https://www.amazon.com/'} >Affiliate Shop</Link>
                </div>
                <div>
                    <button className='hover:bg-[#DC191B] duration-150 border-2 border-[#DC191B] text-white px-7 py-3 text-lg'>Login</button>
                </div>
            </div>
        </div>
    );
};

export default Header;