import { FaChevronRight } from "react-icons/fa";
import ProfileImage from "../../public/images/header.jpeg";
import Hero from "../component/Hero";
import SkillPage from "../pages/SkillPage";
FaChevronRight;

const HomePage = () => {
  return (
    <section id="about" className="bg-white pt-32 pb-16 lg:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Tittle */}
        <div className="mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-[#2c4964]">
            About
            <div className="mt-3 h-[3px] w-12 rounded-full bg-[#d43076]"></div>
          </h1>
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#5a656e]">
                Building web products, exploring UI, and occasionally
                documenting new technical things I have learned
              </p>
          

          {/* Content Grid: Image (4 cols) + Biodata (8 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Profile Image */}
            <div className="lg:col-span-4">
              <img
                src="/images/header.jpeg"
                alt="foto profile"
                className="aspect-[4/5] w-full object-cover"
                style={{ objectPosition: "center 20%" }}
              />
            </div>

            {/* Bio and Details */}
            <div className="lg: col-span-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#2c4964]">
                Web Developer
              </h2>
              <p className="py-3 text-[15px] italic leading-relaxed text-[#5a656e]">
                Frontend developer crafting fast, accesible web interface with
                React and Typescript. I care about clean component architecture,
                smooth micro-interactions, and turning ideas into reliable
                products.
              </p>

              {/* Two-Column Details List */}
              <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                <ul className="space-y-4">
                  <li className="flex items-start gap-2 text-[15px] text-[#5a656e]">
                    <FaChevronRight className="mt-1.5 h-3 w-3 shrink-0 text-[#d43076]" />
                    <span>
                      <strong className="mr-1 font-semibold text-[#2c4964]">
                        Name:
                      </strong>
                      Muhamad Ridho
                    </span>
                  </li>
                  <li className="flex items-start gap-2 text-[15px] text-[#5a656e]">
                    <FaChevronRight className="mt-1.5 h-3 w-3 shrink-0 text-[#d43076]" />
                    <span>
                      <strong className="mr-1 font-semibold text-[#2c4964]">
                        Birthday:
                      </strong>
                      29 Agustus 1993
                    </span>
                  </li>
                  <li className="flex items-start gap-2 text-[15px] text-[#5a656e]">
                    <FaChevronRight className="mt-1.5 h-3 w-3 shrink-0 text-[#d43076]" />
                    <span className="min-w-0 break-words">
                      <strong className="mr-1 font-semibold text-[#2c4964]">
                        Website:
                      </strong>
                      www.example.com
                    </span>
                  </li>
                </ul>
                <ul className="space-y-4">
                  <li className="flex items-start gap-2 text-[15px] text-[#5a656e]">
                    <FaChevronRight className="mt-1.5 h-3 w-3 shrink-0 text-[#d43076]" />
                    <span>
                      <strong className="mr-1 font-semibold text-[#2c4964]">
                        Phone:
                      </strong>
                      +62 821 2253 9599
                    </span>
                  </li>
                  <li className="flex items-start gap-2 text-[15px] text-[#5a656e]">
                    <FaChevronRight className="mt-1.5 h-3 w-3 shrink-0 text-[#d43076]" />
                    <span>
                      <strong className="mr-1 font-semibold text-[#2c4964]">
                        City:
                      </strong>
                      Jakarta, Indonesia
                    </span>
                  </li>
                  <li className="flex items-start gap-2 text-[15px] text-[#5a656e]">
                    <FaChevronRight className="mt-1.5 h-3 w-3 shrink-0 text-[#d43076]" />
                    <span>
                      <strong className="mr-1 font-semibold text-[#2c4964]">
                        Email:
                      </strong>
                      muhamad.ridho32@gmail.com
                    </span>
                  </li>
                </ul>
              </div>
              <p className="mt-6 text-[15px] leading-relaxed text-[#5a656e]">
                Frontend developer focused on building fast, clean, and
                responsive interfaces using React and Tailwind CSS. Experienced
                in translating designs into maintainable components, with a keen
                eye for user interaction details. Currently open to freelance
                projects or collaborationss with product teams.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomePage;
