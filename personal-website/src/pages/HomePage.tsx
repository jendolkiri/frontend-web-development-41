import ProfileImage from "../../public/images/header.jpeg";
import Hero from "../component/Hero";
import SkillPage from "../pages/SkillPage";

const HomePage = () => {
  return (
    <div className="homepage pb-10">
      <div className="container mx-auto px-4">
        <div className="hero flex items-center gap-20">
          <div className="box">
            <Hero />
            <h1 className="text-[32px]/tight font-medium mb-7 mt-7">
              About
              <p className="text-base/8 mb-7">
                Building web products, exploring UI, and occasionally
                documenting new technical things I have learned.
              </p>
            </h1>
            <div className="flex">
              <div className="profile">
                <img src={ProfileImage} alt="foto profile" />
              </div>
              <div className="ml-8">
                <h2 className="text-[32px]/tight">
                  Web Developer
                  <p className="text-base/8 mb-7">
                    Frontend developer crafting fast, accessible web interfaces
                    with React and TypeScript. I care about clean component
                    architecture, smooth micro-interactions, and turning ideas
                    into reliable products.
                  </p>
                </h2>
                <div>
                  <ul className="grid grid-cols-2">
                    <li className="pb-2">
                      <span className="00">Birthday</span>: 29 Agustus 1993
                    </li>
                    <li className="pb-2">Website: www.example.com</li>
                    <li className="pb-2">Phone: 082122539599</li>
                    <li className="pb-2">City: Jakarta, Indonesia</li>
                    <li className="pb-2">Age: 33</li>
                    <li className="pb-2">Degree: -</li>
                    <li className="pb-2">Email: muhamad.ridho32@gmail.com</li>
                    <li className="pb-2">Freelance: Available</li>
                  </ul>
                  <p className="mt-7">
                    Frontend developer focused on building fast, clean, and
                    responsive interfaces using React and Tailwind CSS.
                    Experienced in translating designs into maintainable
                    components, with a keen eye for user interaction details.
                    Currently open to freelance projects or collaborations with
                    product teams.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SKILL PAGE */}
      <SkillPage />
    </div>
  );
};

export default HomePage;
