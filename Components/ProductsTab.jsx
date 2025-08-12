import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const ProductsTab = () => {
    return (
        <div className='max-w-6xl mx-auto'>
            <div className='flex items-center gap-x-10 font-medium'>
                <Link href={'/'} className='text-[#DC191B] py-5'>New Link</Link>
                <Link href={'/'}>Best Products</Link>
                <Link href={'/'}>Top Sells</Link>
            </div>
            <div className='grid grid-cols-4 gap-5 mb-10'>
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
                
            </div>
        </div>
    );
};

export default ProductsTab;