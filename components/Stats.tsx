import React from 'react'

const statsData = [
    { number: "200+", label: "Online Courses" },
    { number: "50+", label: "Expert Teachers" },
    { number: "10K+", label: "Students" },
    { number: "95%", label: "Success Rate" },
]

const Stats = () => {
    return (
        <div className=''>
            <div className="max-w-7xl mx-auto -mt-24 md:mt-0 px-8 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center bg-blue-500 py-16 text-white rounded-2xl">

                {statsData.map((item, index) => (
                    <div 
                        key={index} 
                        className={`flex flex-col items-center space-y-2 
                        ${index !== statsData.length - 1 ? "md:border-r border-white/30" : ""}`}
                    >
                        <p className='text-3xl md:text-4xl font-bold'>
                            {item.number}
                        </p>
                        <p className='text-sm md:text-base font-medium'>
                            {item.label}
                        </p>
                    </div>
                ))}

            </div>
        </div>
    )
}

export default Stats