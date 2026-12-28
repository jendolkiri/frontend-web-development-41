import ProfileImage from "../../public/images/header.jpeg";

const HomePage = () => {
  return (
    <div className="homepage pb-10">
      <div className="container mx-auto px-4">
        <div className="w-full">
          <div className="box">
            <h1 className="text-[32px]/tight font-medium mb-7 mt-7">
              Skills
              <p className="text-base/8 mb-7">
                Necessitatibus eius consequatur ex aliquid fuga eum quidem sint
                consectetur velit
              </p>
            </h1>

            <div
              className="container mx-auto px-4"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* <!-- Kolom Kiri --> */}
                <div className="space-y-6">
                  {/* <!-- HTML --> */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold">HTML</span>
                      <span className="italic">100%</span>
                    </div>
                    <div className="w-full bg-gray-200 h-2.5 rounded-full">
                      <div className="bg-blue-600 h-2.5 rounded-full w-full"></div>
                    </div>
                  </div>

                  {/* <!-- CSS --> */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold">CSS</span>
                      <span className="italic">90%</span>
                    </div>
                    <div className="w-full bg-gray-200 h-2.5 rounded-full">
                      <div className="bg-blue-600 h-2.5 rounded-full w-[90%]"></div>
                    </div>
                  </div>

                  {/* <!-- JavaScript --> */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold">JavaScript</span>
                      <span className="italic">75%</span>
                    </div>
                    <div className="w-full bg-gray-200 h-2.5 rounded-full">
                      <div className="bg-blue-600 h-2.5 rounded-full w-[75%]"></div>
                    </div>
                  </div>
                </div>

                {/* <!-- Kolom Kanan --> */}
                <div className="space-y-6">
                  {/* <!-- PHP --> */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold">PHP</span>
                      <span className="italic">80%</span>
                    </div>
                    <div className="w-full bg-gray-200 h-2.5 rounded-full">
                      <div className="bg-blue-600 h-2.5 rounded-full w-[80%]"></div>
                    </div>
                  </div>

                  {/* <!-- WordPress --> */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold">WordPress/CMS</span>
                      <span className="italic">90%</span>
                    </div>
                    <div className="w-full bg-gray-200 h-2.5 rounded-full">
                      <div className="bg-blue-600 h-2.5 rounded-full w-[90%]"></div>
                    </div>
                  </div>

                  {/* <!-- Photoshop --> */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold">Photoshop</span>
                      <span className="italic">55%</span>
                    </div>
                    <div className="w-full bg-gray-200 h-2.5 rounded-full">
                      <div className="bg-blue-600 h-2.5 rounded-full w-[55%]"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
