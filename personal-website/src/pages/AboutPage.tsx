import { FaChevronRight } from "react-icons/fa";

export default function AboutPage() {
  return (
    <section id="about" className="py-20 bg-white">

      {/* Section Title */}
      <div className=" container mx-auto px-4 mb-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">About</h2>
        <p className="text-gray-600">
          Building web products, exploring UI, and occasionally documenting new
          technical things I have learned
        </p>
      </div>

      {/* About Content */}
      <div className="container mx-auto px-4">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          {/* Profile image */}
          <div className="lg:col-span-4">
            
            <img
              src="/images/Hero.jpeg"
              alt="Profile Image"
              className="w-full h-auto object-cover"
            />
          </div>

          {/* About Information */}
          <div className="lg:col-span-8">

            <h2 className="text-2xl font-bold text-gray-800 mb-4">Web Developer</h2>
            <p className="italic text-gray-600 py-3">
              Frontend developer crafting fast, accesible web interface with
              React and Typescript. I care about clean component architecture,
              smooth micro-interactions, and turning ideas into reliable
              products.
            </p>

            {/* Personal Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-3">
              {/* Left Information */}
              <ul className="space-y-4">
                <li className="flex items-center gap-2">
                  <FaChevronRight className="text-blue-600"/>
                  <span>
                    <strong className="mr-2">Name:</strong>
                    Muhamad Ridho
                  </span>
                </li>

                <li className="flex items-center gap-2">
                  <FaChevronRight className="text-blue-600" />
                  <span>
                    <strong className="mr-2">Birthday:</strong>
                    29 Agustus 1993
                  </span>
                </li>

                <li className="flex items-center gap-2">
                  <FaChevronRight className="text-blue-600" />
                  <span>
                    <strong className="mr-2">Website:</strong>
                    www.example.com
                  </span>
                </li>
              </ul>

              {/* Right Information */}
              <ul className="space-y-4">
                <li className="flex items-center gap-2">
                  <FaChevronRight className="text-blue-600" />
                  <span>
                    <strong className="mr-2">Phone:</strong>
                    +62-821-2253-9599
                  </span>
                </li>

                <li className="flex items-center gap-2">
                  <FaChevronRight className="text-blue-600" />
                  <span>
                    <strong className="mr-2">City:</strong>
                    Jakarta, Indonesia
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <FaChevronRight className="text-blue-600" />
                  <span>
                    <strong className="mr-2">Email:</strong>
                    muhamad.ridho32@gmail.com
                  </span>
                </li>
              </ul>
            </div>

            {/* Description */}
            <p className="text-gray-600 py-3 leading-relaxed">
              Frontend developer focused on building fast, clean, and responsive
              interfaces using React and Tailwind CSS. Experienced in
              translating designs into maintainable components, with a keen eye
              for user interaction details. Currently open to freelance projects
              or collaborationss with product teams.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
