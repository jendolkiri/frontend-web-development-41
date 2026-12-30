export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4 lg:px-0 flex items-center justify-between h-20 relative">
        {/* Logo */}
        <a href="index.html" className="flex items-center">
          <h1 className="text-3xl font-bold text-gray-800">Jendolkiri</h1>
        </a>

        {/* Mobile Menu Toggle */}
        <input type="checkbox" id="menu-toggle" className="peer hidden" />
        <label
          htmlFor="menu-toggle"
          className="lg:hidden cursor-pointer text-3xl text-gray-800"
        >
          <span className="peer-checked:hidden">☰</span>
        </label>

        {/* Navigation */}
        <nav className="hidden peer-checked:flex lg:flex flex-col lg:flex-row absolute lg:static top-20 left-0 w-full lg:w-auto bg-white lg:bg-transparent shadow-md lg:shadow-none p-5 lg:p-0 gap-4 lg:gap-8 items-start lg:items-center">
          <a
            href="#home"
            className="text-gray-700 hover:text-blue-600 transition"
          >
            Home
          </a>
          <a
            href="#about"
            className="text-gray-700 hover:text-blue-600 transition"
          >
            About
          </a>
          <a
            href="#services"
            className="text-gray-700 hover:text-blue-600 transition"
          >
            Services
          </a>
          <a
            href="#portfolio"
            className="text-gray-700 hover:text-blue-600 transition"
          >
            Portfolio
          </a>
          <a
            href="#team"
            className="text-gray-700 hover:text-blue-600 transition"
          >
            Team
          </a>

          {/* Dropdown */}
          <details className="relative group w-full lg:w-auto">
            <summary className="list-none cursor-pointer text-gray-700 hover:text-blue-600 transition flex items-center gap-2">
              Dropdown
              <span className="text-xs">▼</span>
            </summary>
            <ul className=" lg:absolute lg:top-full lg:left-0 lg:mt-4 lg:w-48 lg:bg-white lg:shadow-lg lg:rounded-md pl-4 lg:pl-0 pt-3 lg:pt-2 space-y-3 lg:space-y-0">
              <li>
                <a
                  href="#"
                  className="block lg:px-4 lg:py-3 text-gray-700 hover:text-blue-600 hover:bg-gray-100"
                >
                  Dropdown 1
                </a>
              </li>

              {/* Deep Dropdown */}
              <li>
                <details className="relative group">
                  <summary className="list-none cursor-pointer text-gray-700 hover:text-blue-600 flex items-center justify-between lg:px-4 lg:py-3">
                    Deep Dropdown
                    <span className="text-xs">▼</span>
                  </summary>
                  <ul className="lg:absolute lg:left-full lg:top-0 lg:w-48 lg:bg-white lg:shadow-lg lg:rounded-md pl-4 lg:pl-0 pt-3 lg:pt-0 space-y-3 lg:space-y-0">
                    <li>
                      <a
                        href="#"
                        className="block lg:px-4 lg:py-3 text-gray-700 hover:text-blue-600 hover:bg-gray-100"
                      >
                        Deep Dropdown 1
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="block lg:px-4 lg:py-3 text-gray-700 hover:text-blue-600 hover:bg-gray-100"
                      >
                        Deep Dropdown 2
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="block lg:px-4 lg:py-3 text-gray-700 hover:text-blue-600 hover:bg-gray-100"
                      >
                        Deep Dropdown 3
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="block lg:px-4 lg:py-3 text-gray-700 hover:text-blue-600 hover:bg-gray-100"
                      >
                        Deep Dropdown 4
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="block lg:px-4 lg:py-3 text-gray-700 hover:text-blue-600 hover:bg-gray-100"
                      >
                        Deep Dropdown 5
                      </a>
                    </li>
                  </ul>
                </details>
              </li>
              <li>
                <a
                  href="#"
                  className="block lg:px-4 lg:py-3 text-gray-700 hover:text-blue-600 hover:bg-gray-100"
                >
                  Dropdown 2
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block lg:px-4 lg:py-3 text-gray-700 hover: text-blue-600 hover:bg-gray-100"
                >
                  Dropdown 3
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block lg:px-4 lg:py-3 text-gray-700 hover:text-blue-600 hover:bg-gray-100"
                >
                  Dropdown 4
                </a>
              </li>
            </ul>
          </details>
          <a
            href="#contact"
            className=" text-gray-700 hover:text-blue-600 transition"
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
