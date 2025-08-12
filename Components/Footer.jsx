import Image from "next/image";
import Link from "next/link";


const Footer = () => {
    return (
        <div className="bg-black  p-10">
            <div className=" text-gray-100 max-w-6xl mx-auto grid grid-cols-5 gap-5">
                <div className="col-span-2">
                    <h1 className='text-3xl font-bold text-white'>
                        <span className='bg-[#DC191B] text-white px-3'>DEVICE</span> DOK
                    </h1>
                    <p className="text-sm font-thin mt-3 w-[90%]">Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci et fugit quibusdam perferendis officiis eveniet id, consectetur consequatur similique quos fficiis eveniet id, consectetur consequatur similique q.</p>
                </div>
                <div className="col-span-1">
                    <h3 className="text-xl font-medium">Usefull Link</h3>
                    <div className="text-gray-100 flex flex-col justify-between font-thin text-sm">
                        <Link href={'/'}>Home</Link>

                        <Link href={'/'}>Products</Link>
                        <Link href={'/'}>Blogs</Link>
                        <Link href={'/'}>Affilitate Links</Link>
                    </div>
                </div>
                <div className="col-span-1">
                    <h3 className="text-xl font-medium">Usefull Link</h3>
                    <div className="text-gray-100 flex flex-col justify-between font-thin text-sm">
                        <Link href={'/'}>About</Link>
                        <Link href={'/'}>Privecy Policy</Link>
                        <Link href={'/'}>Terms & Condition</Link>
                    </div>
                </div>

                <div className="col-span-1">
                    <h3 className="text-xl font-medium">Recent Blog</h3>
                    <div className="flex hover:scale-101 hover:rotate-1 duration-500 border border-gray-600 mt-2">
                        <Image src={'/brown-wooden-dock.jpg'} width={50} height={50} alt=''></Image>
                            <div className="p-1">
                                <h1 className='text-xs font-normal uppercase text-white'>Why Ghost of Tsushima could beco me your</h1>
                                <p className="text-xs font-thin text-white lowercase mt-1">Lorem ipsum dolor sit Lorem ipsum..</p>
                            </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;