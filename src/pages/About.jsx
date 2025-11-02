import Header from "../components/Header";
import Footer from "../components/Footer";
import AboutBanner from "../assets/druva-farm/images/AboutUs.jpg";

import aboutusimage from "../assets/druva-farm/images/image5.jpg";
import cabbagecarrot from "../assets/druva-farm/images/cabbagecarrot.jpg";
import ourvalues from "../assets/druva-farm/images/ourvalues.jpg";

import blog1 from "../assets/druva-farm/images/blog1.jpg";
import blog2 from "../assets/druva-farm/images/blog2.jpg";
import blog3 from "../assets/druva-farm/images/blog3.jpg";

export default function About() {
  return (
    <main className="bg-white min-h-screen">
      {/* Fixed Navbar */}
      <Header />

      <section
        className="relative min-h-[85vh] flex items-center bg-cover px-6 md:px-16 pt-[96px]"
        style={{ backgroundImage: `url(${AboutBanner})` }}
      >
        <div className="relative z-10 max-w-3xl text-left left-16"></div>
      </section>

      <section className="py-16 px-6 md:px-16 flex flex-col items-center justify-center">
        <h2 className="font-abhaya-semibold text-3xl text-green-950 mb-2 text-[60px]">
          Our Story
        </h2>

        <p className="font-montserrat-regular text-[18px] text-black max-w-7xl text-center mt-8">
          We work closely with local organic farmers and sustainable growers who
          share our values and passion for the environment. This close-knit
          relationship allows us to offer a curated selection of handpicked,
          pesticide-free produce that you can feel good about.
        </p>

        <section className="py-16 px-6 md:px-16 flex flex-col items-center justify-center mb-2">
          <h2 className="font-abhaya-semibold text-3xl text-green-950 mb-2 text-[60px] mb-2">
            Our Values
          </h2>
          <div className="flex justify-center max-w-7xl gap-10 mt-8">
            <img src={ourvalues} alt="" />
            <div className="flex flex-col ">
              <div className="flex flex-col flex-1 gap-4">
                <h1 className="font-montserrat-bold text-[24px]">
                  Freshness & Quality
                </h1>
                <span className="font-montserrat-regular text-[18px]">
                  We believe that the best-tasting food starts with the best
                  ingredients. Our produce is sourced directly from certified
                  organic farms, ensuring you get the freshest fruits,
                  vegetables, and groceries available.
                </span>
              </div>{" "}
              <div className="flex flex-col flex-1  gap-4">
                <h1 className="font-montserrat-bold text-[24px]">
                  Sustainability
                </h1>
                <span className="font-montserrat-regular text-[18px]">
                  We’re committed to preserving the planet. From sustainable
                  farming practices to eco-friendly packaging, we ensure that
                  every step of our supply chain respects the environment. Our
                  mission isn’t just about organic food—it’s about creating a
                  healthier, more sustainable world.
                </span>
              </div>{" "}
              <div className="flex flex-col  flex-1 gap-4">
                <h1 className="font-montserrat-bold text-[24px]">
                  Community & Integrity
                </h1>
                <span className="font-montserrat-regular text-[18px]">
                  Supporting local farmers is at the heart of our business. By
                  buying directly from small-scale organic growers, we help
                  foster a community of sustainable practices and fair trade. We
                  believe in transparency, honesty, and offering products that
                  are as good for the planet as they are for you.
                </span>
              </div>
            </div>
          </div>
        </section>
      </section>

      <section className="bg-gray-100 mt-16 flex flex-col items-center justify-center gap-12 w-full py-16 mx-auto">
        <div className=" max-w-7xl flex flex-col items-center justify-center gap-4">
          <span className="font-abhaya-semibold text-green-950 leading-none text-[60px]">
            Latest Blog Post & Update Articles
          </span>

          <p className="font-montserrat-regular text-center text-[18px] max-w-4xl text-gray-800">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic
            delectus illo maiores aliquid minus, iusto explicabo? Voluptatibus
            accusantium et saepe, magnam laudantium debitis! Doloribus.
          </p>
        </div>

        <div className="max-w-7xl gap-6 flex m-auto ">
          <div className="flex flex-col gap-6 items-center max-w-3xl">
            <img src={blog1} alt="" className="max-w-3xl" />
            <div className="flex flex-col gap-2 max-w-3xl">
              <span className="font-abhaya-semibold text-[24px]">
                The Hidden Power Of Organic Greens:
              </span>
              <a href="#" className="font-montserrat-bold text[18px]">
                Read more
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-6 items-center m-auto max-w-3xl">
            <img src={blog2} alt="" className="max-w-3xl" />
            <div className="flex flex-col gap-2 max-w-3xl">
              <span className="font-abhaya-semibold text-[24px]">
                Reasons Why Organic Fruits Are Worth Every Bite:
              </span>
              <a href="#" className="font-montserrat-bold text[18px]">
                Read more
              </a>
            </div>
          </div>{" "}
          <div className="flex flex-col gap-6 items-center m-auto max-w-3xl">
            <img src={blog3} alt="" className="max-w-3xl" />
            <div className="flex flex-col gap-2 max-w-3xl">
              <span className="font-abhaya-semibold text-[24px]">
                Organic Fruits. Healthy Living. Clean and Eco-Friendly Choices.
              </span>
              <a href="#" className="font-montserrat-bold text[18px]">
                Read more
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer></Footer>
    </main>
  );
}
