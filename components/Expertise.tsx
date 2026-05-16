import React from "react";

const Expertise = () => {
  const expert = [
    {
      id: 1,
      name: "Michael Johnson",
      course: "Dermatology",
      img: "https://img.magnific.com/free-photo/indoor-picture-cheerful-handsome-young-man-having-folded-hands-looking-directly-smiling-sincerely-wearing-casual-clothes_176532-10257.jpg",
    },
    {
      id: 2,
      name: "Sarah Williams",
      course: "Cardiology",
      img: "https://img.magnific.com/free-photo/waist-up-portrait-handsome-serious-unshaven-male-keeps-hands-together-dressed-dark-blue-shirt-has-talk-with-interlocutor-stands-against-white-wall-self-confident-man-freelancer_273609-16320.jpg?t=st=1778928985~exp=1778932585~hmac=55e46d13db79447a5f447a8963aa6b58aa61b95d677328ae6c89cbcfb3114c94&w=1480",
    },
    {
      id: 3,
      name: "David Smith",
      course: "Neurology",
      img: "https://img.magnific.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg?t=st=1778929048~exp=1778932648~hmac=9f388d63bf03f12474228f795cbd32252d7567762329417aed0e80491aa9bdf7&w=1480",
    },
    {
      id: 4,
      name: "Emma Brown",
      course: "Orthopedic",
      img: "https://img.magnific.com/free-photo/handsome-confident-smiling-man-with-hands-crossed-chest_176420-18743.jpg?t=st=1778929090~exp=1778932690~hmac=ac786a8d4a3e619a536efee6f6efbdf38f745fe5de3c7a28c3b359becca65a49&w=1480",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-8 py-24">

      {/* heading */}
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-3xl md:text-5xl font-bold leading-tight">
          Hundreds of{" "}
          <span className="text-violet-600">Skilled Experts</span> in Various
          Fields
        </h2>

        <p className="text-gray-600 max-w-3xl mx-auto">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis
          beatae quia necessitatibus non sunt ullam architecto.
        </p>
      </div>

      {/* grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

        {expert.map((doc) => (
          <div
            key={doc.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden group"
          >
            {/* image */}
            <div className="overflow-hidden">
              <img
                src={doc.img}
                alt={doc.name}
                className="h-64 w-full object-cover group-hover:scale-105 transition duration-300"
              />
            </div>

            {/* content */}
            <div className="p-5 text-center space-y-1">
              <h3 className="text-lg font-semibold text-gray-900">
                {doc.name}
              </h3>
              <p className="text-sm text-violet-600 font-medium">
                {doc.course}
              </p>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default Expertise;