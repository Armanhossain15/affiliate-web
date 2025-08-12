import Image from 'next/image';
import React from 'react';
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward  } from "react-icons/io";

const BlogSection = () => {
    return (
        <div className='max-w-6xl mx-auto mb-12'>
            <div className='flex justify-between items-center'>
                <h1 className='text-2xl font-medium '>Blogs</h1>
                <div className='flex gap-x-4 items-center'>
                    <span><IoIosArrowBack className='bg-[#DC191B] p-1 text-white text-3xl '/></span>
                    <span><IoIosArrowForward  className='bg-[#DC191B] p-1 text-white text-3xl '/></span>
                </div>
            </div>

            <div className='mt-4 grid grid-cols-4 gap-5'>
                <div className=' col-span-1'>
                    <Image src={'/brown-wooden-dock.jpg'} width={300} height={100} alt=''></Image>
                    
                    <div className='bg-black p-3 pb-5'>
                        <h1 className='text-md font-semibold uppercase text-white'>Why Ghost of Tsushima could beco me your</h1>
                        <p className='text-white font-sm lowercase font-light'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Beatae?...</p>
                    </div>
                </div>
                <div className=' col-span-1'>
                    <Image src={'/brown-wooden-dock.jpg'} width={300} height={100} alt=''></Image>
                    <div className='bg-black p-3 pb-5'>
                        <h1 className='text-md font-semibold uppercase text-white'>Why Ghost of Tsushima could beco me your</h1>
                        <p className='text-white font-sm lowercase font-light'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Beatae?...</p>
                    </div>
                </div>
                <div className=' col-span-1'>
                    <Image src={'/brown-wooden-dock.jpg'} width={300} height={100} alt=''></Image>
                    <div className='bg-black p-3 pb-5'>
                        <h1 className='text-md font-semibold uppercase text-white'>Why Ghost of Tsushima could beco me your</h1>
                        <p className='text-white font-sm lowercase font-light'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Beatae?...</p>
                    </div>
                </div>
                <div className=' col-span-1'>
                    <Image src={'/brown-wooden-dock.jpg'} width={300} height={100} alt=''></Image>
                    <div className='bg-black p-3 pb-5'>
                        <h1 className='text-md font-semibold uppercase text-white'>Why Ghost of Tsushima could beco me your</h1>
                        <p className='text-white font-sm lowercase font-light'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Beatae?...</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BlogSection;