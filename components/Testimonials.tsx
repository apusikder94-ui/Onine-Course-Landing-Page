import React from 'react'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const Testimonials = () => {
  const data = [
    {
      id: 1,
      review:
        "Hello, I'm Laura. I’m very happy I took this course. It completely changed my perspective on natural science.",
      rating: 4.8,
      user: {
        name: "Laura Smith",
        status: "Online",
        pic: "https://randomuser.me/api/portraits/women/68.jpg",
      },
    },
    {
      id: 2,
      review:
        "This platform helped me improve my English speaking skills in a short time.",
      rating: 4.9,
      user: {
        name: "Rahim Khan",
        status: "Offline",
        pic: "https://randomuser.me/api/portraits/men/32.jpg",
      },
    },
    {
      id: 3,
      review:
        "Great instructors and very easy to follow lessons. Highly recommended.",
      rating: 4.7,
      user: {
        name: "Jannat Akter",
        status: "Online",
        pic: "https://randomuser.me/api/portraits/women/44.jpg",
      },
    },
  ]

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-8 py-24">
      {/* Title */}
      <div className="flex flex-col items-center space-y-3 mb-16">
        <h3 className="text-2xl md:text-4xl font-bold text-violet-500 text-center">
          Student Testimonials
        </h3>
        <p className="text-gray-600 text-center max-w-lg">
          Hear what our students say about their learning experience with us.
        </p>
      </div>

      {/* Carousel */}
      <Carousel>
        <CarouselContent>
          {data.map((item) => (
            <CarouselItem
              key={item.id}
              className="md:basis-1/2 lg:basis-1/3"
            >
              <div className="p-6 rounded-2xl bg-white shadow-md hover:shadow-xl transition duration-300 h-full flex flex-col justify-between">
                
                {/* Review */}
                <p className="text-gray-600 mb-6 leading-relaxed text-sm">
                  “{item.review}”
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between">
                  
                  {/* User */}
                  <div className="flex items-center gap-3">
                    <img
                      src={item.user.pic}
                      alt={item.user.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-sm">
                        {item.user.name}
                      </h4>
                      <p className="text-xs text-gray-500">
                        {item.user.status}
                      </p>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center text-yellow-500 text-sm font-semibold">
                    ⭐ {item.rating}
                  </div>

                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  )
}

export default Testimonials