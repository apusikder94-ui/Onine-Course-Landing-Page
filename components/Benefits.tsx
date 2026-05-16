import { ShieldCheck } from "lucide-react";
import Image from "next/image";
import React from "react";
import img1 from "@/public/aboutImg.png"


const Benefits = () => {
  const benefit = [
    { id: 1, name: "Increased Knowledge" },
    { id: 2, name: "Skills Improvement" },
    { id: 3, name: "Learning Flexibility" },
    { id: 4, name: "Improved Quality of Life" },
  ];

  return (
    <div className="bg-blue-50 py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-8">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">

          {/* left image */}
          <div className="flex justify-center">
            <div className="relative h-130 w-full overflow-hidden rounded-2xl">
              <Image
                src={img1}
                fill
                alt="benefits"
                className="object-cover"
              />
            </div>
          </div>

          {/* right content */}
          <div className="space-y-8">

            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              Benefits of Courses <br />
              at <span className="text-violet-600">Wissen</span>
            </h2>

            {/* list */}
            <div className="space-y-4">

              {benefit.map((b) => (
                <div
                  key={b.id}
                  className="group flex items-center gap-4 bg-white p-2 md:p-5 rounded-2xl shadow-md hover:shadow-xl transition duration-300"
                >
                  {/* icon */}
                  <div className="bg-violet-100 p-3 rounded-full group-hover:bg-violet-600 transition">
                    <ShieldCheck className="text-violet-600 group-hover:text-white" />
                  </div>

                  {/* text */}
                  <p className="text-gray-700 font-medium text-sm md:text-lg">
                    {b.name}
                  </p>
                </div>
              ))}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Benefits;