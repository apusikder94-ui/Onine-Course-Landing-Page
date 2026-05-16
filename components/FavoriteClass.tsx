import React from 'react'

const FavoriteClass = () => {
    const classCard = [
        {
            id: 1,
            name: "Learn the alphabet more effectively",
            img: "https://cdn-jagbh.nitrocdn.com/TYVZHePxisufUuSiVWDElscksnaOxEbE/assets/images/source/rev-50b38d4/s39613.pcdn.co/wp-content/uploads/2019/05/twice-the-brainpower-on-this-assignment-picture-id947895256.jpg",
            rating: 4.8
        },
        {
            id: 2,
            name: "30-Day Easy English Speaking Course",
            img: "https://cdn-jagbh.nitrocdn.com/TYVZHePxisufUuSiVWDElscksnaOxEbE/assets/images/source/rev-50b38d4/s39613.pcdn.co/wp-content/uploads/2019/05/twice-the-brainpower-on-this-assignment-picture-id947895256.jpg",
            rating: 4.9
        },
        {
            id: 3,
            name: "Children Visual Art Exploration Course",
            img: "https://cdn-jagbh.nitrocdn.com/TYVZHePxisufUuSiVWDElscksnaOxEbE/assets/images/source/rev-50b38d4/s39613.pcdn.co/wp-content/uploads/2019/05/twice-the-brainpower-on-this-assignment-picture-id947895256.jpg",
            rating: 4.7
        },
    ]

    return (
        <div className='max-w-7xl mx-auto px-6 md:px-8 py-24'>
            
            {/* Title */}
            <div className="flex items-center justify-center mb-16">
                <h2 className='text-3xl md:text-4xl font-bold text-center text-gray-900 leading-tight'>
                    Our Popular Courses at <span className='text-blue-500'>Wissen</span>
                </h2>
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {
                    classCard.map((course) => (
                        <div key={course.id} className="rounded-2xl overflow-hidden shadow hover:shadow-lg transition">
                            
                            <img src={course.img} alt={course.name} className="w-full h-56 object-cover" />

                            <div className="p-4 space-y-2">
                                <p className="text-sm text-gray-500">Online Course</p>
                                <h3 className="font-semibold">{course.name}</h3>

                                <div className="flex items-center justify-between">
                                    <span className="text-yellow-500">⭐ {course.rating}</span>
                                    <button className="text-sm text-blue-500 font-medium">
                                        View Details
                                    </button>
                                </div>
                            </div>

                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default FavoriteClass