import logo from "../assets/logo-bg-removed.webp";
import { FacebookIcon, InstagramIcon } from "./icons/icons";

export default function Footer() {
  return (
    <>
      <footer className="">
        <div className="flex bg-[#52A325] px-32 py-20 justify-evenly">
          <div className="flex flex-col gap-8 flex-1 border-r-[4px] border-[#c1d496]">
            <div className="flex flex-col gap-2 leading-none">
              <span className="font-abhaya-semibold text-[60px] text-white">
                All Natural Greens
              </span>
              <span className="font-abhaya-semibold text-[60px] text-white">
                For A Healthier You.
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-abhaya-semibold text-[32px] text-white">
                Sitemap
              </span>
              <div className="flex gap-8">
                <a
                  href="#"
                  className="font-montserrat-regular text-white text-[18px]"
                >
                  Home
                </a>
                <a
                  href="#"
                  className="font-montserrat-regular text-white text-[18px]"
                >
                  About
                </a>
                <a
                  href="#"
                  className="font-montserrat-regular text-white text-[18px]"
                >
                  Blogs
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-center items-center gap-6">
            <img src={logo} alt="" className="w-96" />
            <div className="flex items-center gap-8">
              <FacebookIcon />
              <InstagramIcon></InstagramIcon>
            </div>
            <div>
              <span className="font-montserrat-regular text-white text-[18px]">
                Copyright @ druvafarms
              </span>
            </div>
          </div>
          <div></div>
          <div className="pl-8 flex flex-col gap-8 flex-1 border-l-[4px] border-[#c1d496]">
            <div>
              <span className="font-abhaya-semibold text-[32px] text-white">
                Get In Touch
              </span>
              <p className="font-montserrat-regular text-[18px] text-white max-w-2xl">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                Provident facilis unde labore molestias autem eligendi numquam
                repellendus tempore.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-montserrat-regular text-[18px] text-white">
                druvafarms@gmail.com
              </span>
              <span className="font-montserrat-regular text-[18px] text-white">
                druvafarms.com
              </span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
