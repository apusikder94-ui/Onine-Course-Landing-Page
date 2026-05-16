import React from 'react'
import { Button } from './ui/button'
import HeroImg from "@/public/hero.jpeg"
import Image from 'next/image'
const Hero = () => {
    return (
        <div className='max-w-7xl mx-auto px-6 md:px-8 pt-10 md:pt-0 py-28 md:py-0 '>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-20 items-center h-screen'>
                {/* text section */}
                <div className="space-y-6">
                    <h1 className='text-4xl md:text-6xl font-bold leading-tight text-gray-900'><span className='text-violet-500'>Course</span> Onine <br /> Tutoring Is <span className='text-violet-500'>Here!</span>Come Join</h1>
                    <p className='text-sm md:text-lg font-medium text-gray-500'>
                        Welcome to our online learning platform. We provide practical, real-world knowledge designed to help you grow your skills and succeed — anytime, anywhere.
                    </p>
                    <div className='flex items-center gap-3 md:gap-10'>
                        <Button className='py-5 px-8 md:px-10 bg-blue-500 text-gray-50'>Get Start</Button>
                        <Button className='py-5 px-8 md:px-10 bg-transparent text-violet-500 ring hover:bg-blue-500 hover:text-white transition-all duration-300'>Get Start</Button>
                    </div>
                </div>
                {/* images section */}
                <div className="flex items-center justify-center w-full h-130 md:h-215 relative ">
                    <Image
                        src={HeroImg}
                        alt="Hero Image"
                        fill
                        className="object-contain rounded-xl"
                    />
                </div>
            </div>
        </div>
    )
}

export default Hero