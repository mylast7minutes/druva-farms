// import logo from "../assets/logo-bg-removed.webp";
// import { FacebookIcon, InstagramIcon } from "./icons/icons";

// export default function Footer() {
//   return (
//     <>
//       <footer className="">
//         <div className="flex bg-[#52A325] px-32 py-20 justify-evenly">
//           <div className="flex flex-col gap-8 flex-1 border-r-[4px] border-[#c1d496]">
//             <div className="flex flex-col gap-2 leading-none">
//               <span className="font-abhaya-semibold text-[60px] text-white">
//                 All Natural Greens
//               </span>
//               <span className="font-abhaya-semibold text-[60px] text-white">
//                 For A Healthier You.
//               </span>
//             </div>
//             <div className="flex flex-col">
//               <span className="font-abhaya-semibold text-[32px] text-white">
//                 Sitemap
//               </span>
//               <div className="flex gap-8">
//                 <a
//                   href="#"
//                   className="font-montserrat-regular text-white text-[18px]"
//                 >
//                   Home
//                 </a>
//                 <a
//                   href="#"
//                   className="font-montserrat-regular text-white text-[18px]"
//                 >
//                   About
//                 </a>
//                 <a
//                   href="#"
//                   className="font-montserrat-regular text-white text-[18px]"
//                 >
//                   Blogs
//                 </a>
//               </div>
//             </div>
//           </div>

//           <div className="flex flex-1 flex-col justify-center items-center gap-6">
//             <img src={logo} alt="" className="w-96" />
//             <div className="flex items-center gap-8">
//               <FacebookIcon />
//               <InstagramIcon></InstagramIcon>
//             </div>
//             <div>
//               <span className="font-montserrat-regular text-white text-[18px]">
//                 Copyright @ druvafarms
//               </span>
//             </div>
//           </div>
//           <div></div>
//           <div className="pl-8 flex flex-col gap-8 flex-1 border-l-[4px] border-[#c1d496]">
//             <div>
//               <span className="font-abhaya-semibold text-[32px] text-white">
//                 Get In Touch
//               </span>
//               <p className="font-montserrat-regular text-[18px] text-white max-w-2xl">
//                 Lorem, ipsum dolor sit amet consectetur adipisicing elit.
//                 Provident facilis unde labore molestias autem eligendi numquam
//                 repellendus tempore.
//               </p>
//             </div>

//             <div className="flex flex-col gap-2">
//               <span className="font-montserrat-regular text-[18px] text-white">
//                 druvafarms@gmail.com
//               </span>
//               <span className="font-montserrat-regular text-[18px] text-white">
//                 druvafarms.com
//               </span>
//             </div>
//           </div>
//         </div>
//       </footer>
//     </>
//   );
// }

import logo from "../assets/logo-bg-removed.webp";
import { FacebookIcon, InstagramIcon } from "./icons/icons";

export default function Footer() {
  return (
    <footer className="bg-[#52A325] text-white mt-16">
      <div className="flex flex-col lg:flex-row justify-between gap-12 px-6 sm:px-12 lg:px-32 py-16">
        {/* Left Section */}
        <div className="flex flex-col gap-8 flex-1 border-b-[2px] lg:border-b-0 lg:border-r-[4px] border-[#c1d496] pb-8 lg:pb-0">
          <div className="flex flex-col gap-2 leading-none">
            <span className="font-abhaya-semibold text-[36px] sm:text-[48px] lg:text-[60px]">
              All Natural Greens
            </span>
            <span className="font-abhaya-semibold text-[36px] sm:text-[48px] lg:text-[60px]">
              For A Healthier You.
            </span>
          </div>

          <div className="flex flex-col gap-4">
            <span className="font-abhaya-semibold text-[24px] sm:text-[28px] lg:text-[32px]">
              Sitemap
            </span>
            <div className="flex flex-wrap gap-6 sm:gap-8">
              <a
                href="/"
                className="font-montserrat-regular text-[16px] sm:text-[18px] hover:underline"
              >
                Home
              </a>
              <a
                href="/about"
                className="font-montserrat-regular text-[16px] sm:text-[18px] hover:underline"
              >
                About
              </a>
              <a
                href="/blogs"
                className="font-montserrat-regular text-[16px] sm:text-[18px] hover:underline"
              >
                Blogs
              </a>
            </div>
          </div>
        </div>

        {/* Center Section */}
        <div className="flex flex-col items-center justify-center text-center flex-1 gap-6 border-b-[2px] lg:border-b-0 py-8 lg:py-0">
          <img src={logo} alt="Druva Farms Logo" className="w-48 sm:w-64" />
          <div className="flex items-center gap-8">
            <FacebookIcon className="w-6 h-6 cursor-pointer hover:opacity-80 transition" />
            <InstagramIcon className="w-6 h-6 cursor-pointer hover:opacity-80 transition" />
          </div>
          <div>
            <span className="font-montserrat-regular text-[16px] sm:text-[18px]">
              © {new Date().getFullYear()} druvafarms
            </span>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex flex-col gap-8 flex-1 lg:pl-8 border-t-[2px] lg:border-t-0 lg:border-l-[4px] border-[#c1d496] pt-8 lg:pt-0">
          <div>
            <span className="font-abhaya-semibold text-[24px] sm:text-[28px] lg:text-[32px]">
              Get In Touch
            </span>
            <p className="font-montserrat-regular text-[16px] sm:text-[18px] mt-4 max-w-xl">
              We’d love to hear from you! Whether you have a question about our
              products, need help with your order, or just want to say hello,
              feel free to reach out anytime.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <a
              href="mailto:druvafarms@gmail.com"
              className="font-montserrat-regular text-[16px] sm:text-[18px] hover:underline"
            >
              druvafarms@gmail.com
            </a>
            <a
              href="https://druvafarms.com"
              target="_blank"
              rel="noreferrer"
              className="font-montserrat-regular text-[16px] sm:text-[18px] hover:underline"
            >
              druvafarms.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
