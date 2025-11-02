import Header from "../components/Header";
import Footer from "../components/Footer";

import BlogPost from "../components/BlogPost";
import blog1 from "../assets/druva-farm/images/blog1.jpg";
import blog2 from "../assets/druva-farm/images/blog2.jpg";
import blog3 from "../assets/druva-farm/images/blog3.jpg";

import { FilterIcon } from "../components/icons/icons";

export default function Blogs() {
  return (
    <main className="bg-white min-h-screen">
      <Header />
      <div className="h-48"></div>

      <div className="max-w-7xl flex items-center m-auto justify-between">
        <button className="bg-[#00B207] flex gap-2 px-6 py-2 rounded-full">
          <span className="font-montserrat-regular text-[18px] text-white ">
            Filter
          </span>
          <FilterIcon></FilterIcon>
        </button>

        <div className="flex gap-2 items-center">
          <label
            htmlFor="sort"
            className="font-montserrat-regular text-[18px] text-gray-600  "
          >
            Sort by:
          </label>
          <select
            id="sort"
            className="border border-gray-300 rounded-md px-6 py-4 text-[18px] focus:outline-none"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="title">Title (A–Z)</option>
          </select>
        </div>
        <div>
          <span className="font-montserrat-regular text-[18px] text-black  ">
            6 results found
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 grid-rows-2 gap-8 items-center justify-evenly m-auto max-w-7xl mt-16">
        {" "}
        <BlogPost
          image={blog1}
          title={"Random title to fill space"}
          url={"/"}
        ></BlogPost>{" "}
        <BlogPost
          image={blog2}
          title={"Random title to fill space"}
          url={"/"}
        ></BlogPost>{" "}
        <BlogPost
          image={blog3}
          title={"Random title to fill space"}
          url={"/"}
        ></BlogPost>
        <BlogPost
          image={blog1}
          title={"Random title to fill space"}
          url={"/"}
        ></BlogPost>{" "}
        <BlogPost
          image={blog2}
          title={"Random title to fill space"}
          url={"/"}
        ></BlogPost>{" "}
        <BlogPost
          image={blog3}
          title={"Random title to fill space"}
          url={"/"}
        ></BlogPost>
      </div>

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
