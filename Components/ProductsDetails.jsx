import Image from 'next/image';
import React from 'react';

const ProductsDetails = () => {
    return (
        <div className='my-12'>
            <div className='grid grid-cols-7 gap-x-10'>
                <div className='col-span-3'>
                    <div className='border flex justify-center items-center'>
                        <div className='flex flex-col  items-center gap-y-4'>
                            <span className='border'> <Image src={'/maicrophone 1.webp'} alt='' width={100} height={200} ></Image> </span>
                            <span className='border'> <Image src={'/maicrophone 1.webp'} alt='' width={100} height={200} ></Image> </span>
                            
                        </div>
                        <div>
                            <Image src={'/maicrophone 1.webp'} alt='' width={400} height={200} ></Image>
                        </div>

                    </div>
                </div>
                <div className='col-span-4 border p-5'>
                    <h1 className='text-5xl font-bold'>Logitech Ergo K860 Wireless Gaming microphone</h1>
                    <div className='border flex justify-between items-center p-5 mt-9'>
                        <h2 className='text-2xl font-bold text-[#ff6200]'>Amazon</h2>
                        <button className='hover:scale-104 duration-300 hover:rotate-1 bg-[#DC191B] text-white px-16 py-3 text-lg font-semibold'>Buy Now</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductsDetails;