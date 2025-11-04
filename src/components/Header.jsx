// import logo from "../assets/druva-farms-logo.webp"

// export default function Header() {
//     return (<>
//         <nav>
//             <div className="flex bg-white items-center justify-between px-[128px] fixed w-full py-2 z-100 h-24">

//                 <div id="logo"><img src={logo} alt="" width={160} /></div>
//                 <div id="links" className="flex gap-8">
//                     <a href="/" className="font-medium text-lg">Home</a>
//                     <a href="/about" className="font-medium text-lg">About</a>
//                     <a href="/blogs" className="font-medium text-lg">Blog</a>
//                 </div>
//             </div>
//         </nav>
//     </>)
// }

import { useState } from "react";
import logo from "../assets/druva-farms-logo.webp";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
      <div className="flex items-center justify-between px-6 sm:px-12 lg:px-32 py-4">
        {/* Logo */}
        <a href="/" className="flex items-center">
          <img src={logo} alt="Druva Farms Logo" className="w-32 sm:w-40" />
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-10">
          <a
            href="/"
            className="font-montserrat-regular text-lg text-gray-800 hover:text-[#52A325] transition"
          >
            Home
          </a>
          <a
            href="/about"
            className="font-montserrat-regular text-lg text-gray-800 hover:text-[#52A325] transition"
          >
            About
          </a>
          <a
            href="/blogs"
            className="font-montserrat-regular text-lg text-gray-800 hover:text-[#52A325] transition"
          >
            Blog
          </a>
        </div>

        {/* Hamburger Icon */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-2 rounded-md border border-gray-300"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className="w-6 h-[2px] bg-gray-800"></span>
          <span className="w-6 h-[2px] bg-gray-800"></span>
          <span className="w-6 h-[2px] bg-gray-800"></span>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col bg-white shadow-md border-t border-gray-200 px-6 py-4">
          <a
            href="/"
            className="py-2 text-lg text-gray-800 hover:text-[#52A325] transition"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </a>
          <a
            href="/about"
            className="py-2 text-lg text-gray-800 hover:text-[#52A325] transition"
            onClick={() => setMenuOpen(false)}
          >
            About
          </a>
          <a
            href="/blogs"
            className="py-2 text-lg text-gray-800 hover:text-[#52A325] transition"
            onClick={() => setMenuOpen(false)}
          >
            Blog
          </a>
        </div>
      )}
    </nav>
  );
}
