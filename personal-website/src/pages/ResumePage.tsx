export default function ResumePage() {
  return (
    <section id="resume" className="py-20 bg-gray-50">
      {/* Section Title */}
      <div
        className="container mx-auto px-4 mb-12 text-center"
        data-aos="fade-up"
      >
        <h2 className="text-3xl font-bold mb-4">Resume</h2>
        <p className="text-gray-600">
          Frontend developer with 3 years of experience building responsive,
          fast, and accessible web interfaces using React, TypeScript, and
          Tailwind CSS.
        </p>
      </div>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left Column */}
          <div data-aos="fade-up" data-aos-delay="100">
            {/* Summary */}
            <h3 className="text-2xl font-bold mb-6">Summary</h3>
            <div className="border-l-2 border-blue-600 pl-6 pb-6 relative">
              <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-blue-600"></span>
              <h4 className="text-lg font-bold mb-2">Brandon Johnson</h4>
              <p className="italic text-gray-600 mb-4">
                Innovative and deadline-driven Graphic Designer with 3+ years of
                experience designing and developing user-centered digital/print
                marketing material from initial concept to final, polished
                deliverable.
              </p>
              <ul className=" list-disc pl-5 space-y-2 text-gray-600">
                <li>Portland par 127,Orlando, FL</li>
                <li>(123) 456-7891</li>
                <li>alice.barkley@example.com</li>
              </ul>
            </div>

            {/* Education */}
            <h3 className="text-2xl font-bold mt-8 mb-6">Education</h3>
            <div className="border-l-2 border-blue-600 pl-6 pb-6 relative">
              <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-blue-600"></span>
              <h4 className="text-lg font-bold mb-2">
                Master of Fine Arts & Graphic Design
              </h4>
              <h5 className="inline-block bg-blue-100 text-blue-700 px-3 py-1 font-semibold text-sm mb-3">
                2015 - 2016
              </h5>
              <p className="italic text-gray-600 mb-3">
                Rochester Institute of Technology, Rochester, NY
              </p>
              <p className="text-gray-600">
                Qui deserunt veniam. Et sed aliquam labore tempore sed quisquam
                iusto autem sit. Ea vero voluptatum qui ut dignissimos deleniti
                nerada porti sand markend
              </p>
            </div>
            <div className="border-l-2 border-blue-600 pl-6 pb-6 relative">
              <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-blue-600"></span>
              <h4 className="text-lg font-bold mb-2">
                Bachelor of Fine Arts & Graphic Design
              </h4>
              <h5 className="inline-block bg-blue-100 text-blue-700 px-3 py-1 font-semibold text-sm mb-3">
                2010 - 2014
              </h5>
              <p className="italic text-gray-600 mb-3">
                Rochester Institute of Technology, Rochester, NY
              </p>
              <p className="text-gray-600">
                Quia nobis sequi est occaecati aut. Repudiandae et iusto quae
                reiciendis et quis Eius vel ratione eius unde vitae rerum
                voluptates asperiores voluptatem Earum molestiae consequatur
                neque etlon sader mart dila
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div data-aos="fade-up" data-aos-delay="200">
            {/* Professional Experience*/}
            <h3 className="text-2xl font-bold mb-6">Professional Experience</h3>
            <div className="border-l-2 border-blue-600 pl-6 pb-6 relative">
              <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-blue-600"></span>
              <h4 className="text-lg font-bold mb-2">
                Senior graphic design specialist
              </h4>
              <h5 className="inline-block bg-blue-100 text-blue-700 px-3 py-1 font-semibold text-sm mb-3">
                2019 - Present
              </h5>
              <p className="italic text-gray-600 mb-3">
                Experion, New York, NY
              </p>
              <ul className="list-disc pl-5 space-y-2 text-gray-600">
                <li>
                  Lead in the design, development, and implementation of the
                  graphic, layout, and production communication materials
                </li>
                <li>
                  Delegate tasks to the 7 members of the design team and provide
                  counsel on all aspect of the project
                </li>
                <li>
                  Supervise the assessment of all graphic materials in order to
                  ensure quality and accuracy of the design
                </li>
                <li>
                  Oversee the efficient use of production project budgets
                  ranging from $2,000 - $25,000
                </li>
              </ul>
            </div>
            <div className="border-l-2 border-blue-600 pl-6 pb-6 relative">
              <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-blue-600"></span>
              <h4 className="text-lg font-bold mb-2">
                Graphic design specialist
              </h4>
              <h5 className="inline-block bg-blue-100 text-blue-700 px-3 py-1 font-semibold text-sm mb-3">
                2017 - 2018
              </h5>
              <p className="italic text-gray-600 mb-3">
                Stepping Stone Advertising, New York, NY
              </p>
              <ul className="list-disc pl-5 space-y-2 text-gray-600">
                <li>
                  Developed numerous marketing programs (logos,
                  brochures,infographics, presentations, and advertisements).
                </li>
                <li>
                  Managed up to 5 projects or tasks at a given time while under
                  pressure
                </li>
                <li>
                  Recommended and consulted with clients on the most appropriate
                  graphic design
                </li>
                <li>
                  Created 4+ design presentations and proposals a month for
                  clients and account managers
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
