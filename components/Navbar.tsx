import React from 'react'
import Logo from "@/public/logo.jpg"
import Image from 'next/image'
import { Button } from './ui/button'
const menu = [
    {
        id: 1,
        name: "Home"
    },
    {
        id: 2,
        name: "Course"
    },
    {
        id: 3,
        name: "About"
    },
    {
        id: 4,
        name: "Contact us"
    },
]

const Navbar = () => {
    return (
        <div className='border-b'>
            <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between py-2 ">
                {/* logo section or menu */}
                <div className="flex items-center justify-between">
                    <div className='flex items-center justify-center gap-10'>
                        <Image
                            className='w-16 object-cover'
                            src={Logo} alt='logo'
                        />
                        <div className='hidden md:block'>
                            <div className='flex items-center justify-center gap-5'>
                                {
                                    menu.map((menu) => (
                                        <div
                                            key={menu.id}
                                            className="text-sm font-medium text-gray-900 cursor-pointer transition-all duration-300 hover:bg-violet-500 px-2 hover:px-3 py-1.5 rounded-2xl hover:text-white">
                                            <p>{menu.name}</p>
                                        </div>
                                    ))
                                }
                            </div>
                        </div>
                    </div>
                </div>
                {/* cta section */}
                <div className=' flex items-center justify-center gap-5'>
                    <Button className='bg-transparent text-violet-500 ring px-6'>Sign in</Button>
                    <Button className='bg-blue-500 text-gray-50 ring px-6'>Sign in</Button>
                </div>
            </div>
        </div>
    )
}

export default Navbar