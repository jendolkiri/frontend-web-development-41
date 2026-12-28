import { useEffect, useState } from "react";
import { AiOutlineMenu } from "react-icons/ai";

const Navbar = () => {
  const [show, setShow] = useState(false);
  const [scroll, setScroll] = useState(false);

  const handleClick = () => {
    setShow(!show);
  };

  const nameWebsite = "Jendol Kiri";

  let menuActive = show ? "left-0" : "-left-full";

  useEffect(() => {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 5) {
        setScroll(true);
        setShow(false);
      } else {
        setScroll(false);
      }
    });
  });

  let scrollActive = scroll ? "py-6 bg-white shadow" : "py-5";

  return (
    <div
      className={`sticky navbar top-0 z-50 w-full transition-all ${scrollActive}`}
    >
      <div className="container mx-auto px-15">
        <div className="navbar-box flex items-center justify-between">
          <div className="logo">
            <h1 className="text-4xl font-bold">{nameWebsite}</h1>
          </div>
          <ul
            className={`flex lg:gap-12 md:static md:flex-row md:shadow-none md:bg-transparent md:w-auto md:h-full md:translate-y-0 gap-8 fixed ${menuActive} top-1/2 -translate-y-1/2 flex-col px-8 py-6 rounded shadow-lg shadow-slate-300`}
          >
            <li>
              <a
                href="#"
                className="font-medium opacity-60 text-whi hover:text-[#d43076]"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#"
                className="font-medium opacity-60 hover:text-[#d43076]"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#"
                className="font-medium opacity-60 hover:text-[#d43076]"
              >
                Resume
              </a>
            </li>
            <li>
              <a
                href="#"
                className="font-medium opacity-60 hover:text-[#d43076]"
              >
                Portfolio
              </a>
            </li>
            <li>
              <a
                href="#"
                className="font-medium opacity-60 hover:text-[#d43076]"
              >
                Service
              </a>
            </li>
            <li>
              <a
                href="#"
                className="font-medium opacity-60 hover:text-[#d43076]"
              >
                Contact
              </a>
            </li>
          </ul>
          <i>
            <AiOutlineMenu
              className="text-3xl md:hidden block"
              onClick={handleClick}
            />
          </i>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
