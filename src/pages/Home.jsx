// import Header from "../components/Header";
// import Footer from "../components/Footer";
// import banner from "../assets/druva-farm/images/banner1.webp";

// import aboutusimage from "../assets/druva-farm/images/image5.jpg";
// import cabbagecarrot from "../assets/druva-farm/images/cabbagecarrot.jpg";

// import blog1 from "../assets/druva-farm/images/blog1.jpg";
// import blog2 from "../assets/druva-farm/images/blog2.jpg";
// import blog3 from "../assets/druva-farm/images/blog3.jpg";

// import ic1 from "../assets/druva-farm/images/OBJECTS.png";
// import ic2 from "../assets/druva-farm/images/OBJECTS-1.png";
// import ic3 from "../assets/druva-farm/images/OBJECTS-2.png";

// export default function Home() {
//   return (
//     <main className="bg-white min-h-screen">
//       {/* Fixed Navbar */}
//       <Header />

//       {/* Hero Section */}
//       <section
//         className="relative min-h-[85vh] flex items-center bg-cover bg-center px-6 md:px-16 pt-[96px]"
//         style={{ backgroundImage: `url(${banner})` }}
//       >
//         {/* Text Content */}
//         <div className="relative z-10 max-w-3xl text-left left-16">
//           <h1 className="font-abhaya-extrabold text-[64px] md:text-[88px] leading-none text-[#84AA2E]">
//             Organic Food
//             <br />
//             For A Golden Life.
//           </h1>
//           <p className="font-montserrat-regular mt-4 text-[18px] text-gray-800">
//             From sustainable farms to your kitchen, we bring you food that cares
//             for you, for farmers, and for the planet.
//           </p>
//           <p className="font-montserrat-regular text-[18px] mt-2 text-gray-800">
//             Choose organic, and be part of a movement towards a greener,
//             healthier world.
//           </p>
//         </div>
//       </section>

//       <section className="py-16 px-6 md:px-16 flex flex-col items-center justify-center">
//         <h2 className="font-abhaya-semibold text-3xl text-green-950 mb-2 text-[60px]">
//           Why Choose Organic?
//         </h2>
//         <p className="font-montserrat-bold text-[18px] text-[#84AA2E] max-w-2xl">
//           Pure, Safe, and Nurtrient-Rich
//         </p>
//         <p className="font-montserrat-regular text-[18px] text-black max-w-4xl text-center mt-8">
//           Pure, chemical-free products grown without GMOs or harmful pesticides,
//           carefully sourced from farmers who value your health and the planet's
//           well-being.
//         </p>

//         <div className="grid grid-cols-3 max-w-6xl gap-6 mt-8">
//           <div className="flex flex-col items-center justify-center bg-green-50 px-32 py-8 rounded-md">
//             <div className="w-32 h-32 flex items-center justify-center">
//               <img src={ic1} alt="" />
//             </div>
//             <div className="flex flex-col gap-2 items-center mt-8">
//               <span className="font-montserrat-bold text-[18px]">
//                 No harmful chemicals
//               </span>
//               <span className="font-montserrat-regular text-[18px] w-72 text-center">
//                 Just the goodness of nature
//               </span>
//             </div>
//           </div>
//           <div className="flex flex-col items-center justify-center bg-green-50 px-32 py-8 rounded-md">
//             <div className="w-32 h-32 flex items-center justify-center">
//               <img src={ic2} alt="" />
//             </div>
//             <div className="flex flex-col gap-2 items-center mt-8">
//               <span className="font-montserrat-bold text-[18px]">
//                 Sustainably sourced
//               </span>
//               <span className="font-montserrat-regular text-[18px] w-72 text-center">
//                 Supporting eco-friendly farming practices
//               </span>
//             </div>
//           </div>
//           <div className="flex flex-col items-center justify-center bg-green-50 px-32 py-8 rounded-md">
//             <div className="w-32 h-32 flex justify-center">
//               <img src={ic3} alt="" />
//             </div>
//             <div className="flex flex-col gap-2 items-center mt-8">
//               <span className="font-montserrat-bold text-[18px]">
//                 Packed with nutrients
//               </span>
//               <span className="font-montserrat-regular text-[18px] w-72 text-center">
//                 To fuel your body with everything it needs
//               </span>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="max-w-6xl flex items-center m-auto justify-between gap-6">
//         <div>
//           <img src={aboutusimage} alt="vegetables" width={512} />
//         </div>

//         <div className="max-w-xl">
//           <div className="flex flex-col gap-6">
//             <div className="flex flex-col gap-4">
//               <span className="font-montserrat-bold text-[18px] text-[#84AA2E]">
//                 About us
//               </span>

//               <h2 className="font-abhaya-semibold text-green-950 leading-none text-[60px]">
//                 Your Source For Fresh Organic Goodness
//               </h2>
//             </div>

//             <div className="">
//               <p className="font-montserrat-regular text-[18px]">
//                 At Druva Farms, we’re passionate about bringing you the purest,
//                 freshest, and healthiest organic vegetables, fruits, and grocery
//                 items available. Our mission is simple: to make organic living
//                 more accessible, convenient, and enjoyable for everyone.
//               </p>

//               <button className="font-montserrat-bold text-[14px] bg-[#52A235] px-8 py-4 rounded-bl-4xl rounded-tr-4xl mt-4 text-white">
//                 DISCOVER MORE
//               </button>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="max-w-6xl flex items-center m-auto justify-between gap-6 mt-8">
//         <div className="flex flex-col max-w-xl gap-8">
//           <div className="flex flex-col gap-4">
//             <h2 className="font-abhaya-semibold text-green-950 leading-none text-[60px]">
//               Go Organic.
//             </h2>
//             <h2 className="font-abhaya-semibold text-green-950 leading-none text-[60px]">
//               Feel The Difference
//             </h2>
//           </div>
//           <div>
//             <p className="font-montserrat-regular text-[18px] ">
//               We care about your health and the planet. That’s why our certified
//               organic products meet the highest standards for purity and safety.
//               Switching to organic isn’t just about eating better — it’s a
//               lifestyle choice for a healthier you and a greener world.{" "}
//             </p>
//           </div>
//         </div>
//         <div>
//           <img src={cabbagecarrot} alt="cabbage and carrot" />
//         </div>
//       </section>

//       <section className="bg-gray-100 mt-16 flex flex-col items-center justify-center gap-12 w-full py-16 mx-auto">
//         <div className=" max-w-7xl flex flex-col items-center justify-center gap-4">
//           <span className="font-abhaya-semibold text-green-950 leading-none text-[60px]">
//             Latest Blog Post & Update Articles
//           </span>

//           <p className="font-montserrat-regular text-center text-[18px] max-w-4xl text-gray-800">
//             Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic
//             delectus illo maiores aliquid minus, iusto explicabo? Voluptatibus
//             accusantium et saepe, magnam laudantium debitis! Doloribus.
//           </p>
//         </div>

//         <div className="max-w-7xl gap-6 flex m-auto ">
//           <div className="flex flex-col gap-6 items-center max-w-3xl">
//             <img src={blog1} alt="" className="max-w-3xl" />
//             <div className="flex flex-col gap-2 max-w-3xl">
//               <span className="font-abhaya-semibold text-[24px]">
//                 The Hidden Power Of Organic Greens:
//               </span>
//               <a href="#" className="font-montserrat-bold text[18px]">
//                 Read more
//               </a>
//             </div>
//           </div>
//           <div className="flex flex-col gap-6 items-center m-auto max-w-3xl">
//             <img src={blog2} alt="" className="max-w-3xl" />
//             <div className="flex flex-col gap-2 max-w-3xl">
//               <span className="font-abhaya-semibold text-[24px]">
//                 Reasons Why Organic Fruits Are Worth Every Bite:
//               </span>
//               <a href="#" className="font-montserrat-bold text[18px]">
//                 Read more
//               </a>
//             </div>
//           </div>{" "}
//           <div className="flex flex-col gap-6 items-center m-auto max-w-3xl">
//             <img src={blog3} alt="" className="max-w-3xl" />
//             <div className="flex flex-col gap-2 max-w-3xl">
//               <span className="font-abhaya-semibold text-[24px]">
//                 Organic Fruits. Healthy Living. Clean and Eco-Friendly Choices.
//               </span>
//               <a href="#" className="font-montserrat-bold text[18px]">
//                 Read more
//               </a>
//             </div>
//           </div>
//         </div>
//       </section>

//       <Footer></Footer>
//     </main>
//   );
// }

import Header from "../components/Header";
import Footer from "../components/Footer";

import banner from "../assets/druva-farm/images/banner1.webp";
import aboutusimage from "../assets/druva-farm/images/image5.jpg";
import cabbagecarrot from "../assets/druva-farm/images/cabbagecarrot.jpg";

import blog1 from "../assets/druva-farm/images/blog1.jpg";
import blog2 from "../assets/druva-farm/images/blog2.jpg";
import blog3 from "../assets/druva-farm/images/blog3.jpg";

import ic1 from "../assets/druva-farm/images/OBJECTS.png";
import ic2 from "../assets/druva-farm/images/OBJECTS-1.png";
import ic3 from "../assets/druva-farm/images/OBJECTS-2.png";

export default function Home() {
  return (
    <main className="bg-white min-h-screen">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section
        className="relative min-h-[85vh] flex items-center justify-center bg-cover bg-center px-6 sm:px-10 md:px-16 pt-[96px]"
        style={{ backgroundImage: `url(${banner})` }}
      >
        <div className="relative z-10 text-left max-w-3xl md:left-16">
          <h1 className="font-abhaya-extrabold text-[42px] sm:text-[54px] md:text-[72px] lg:text-[88px] leading-tight text-[#84AA2E]">
            Organic Food
            <br />
            For A Golden Life.
          </h1>
          <p className="font-montserrat-regular mt-4 text-[16px] sm:text-[18px] text-gray-800">
            From sustainable farms to your kitchen, we bring you food that cares
            for you, for farmers, and for the planet.
          </p>
          <p className="font-montserrat-regular text-[16px] sm:text-[18px] mt-2 text-gray-800">
            Choose organic, and be part of a movement towards a greener,
            healthier world.
          </p>
        </div>
      </section>

      {/* Why Choose Organic */}
      <section className="py-16 px-6 md:px-12 flex flex-col items-center justify-center text-center">
        <h2 className="font-abhaya-semibold text-[36px] sm:text-[48px] md:text-[60px] text-green-950 mb-2">
          Why Choose Organic?
        </h2>
        <p className="font-montserrat-bold text-[16px] sm:text-[18px] text-[#84AA2E]">
          Pure, Safe, and Nutrient-Rich
        </p>
        <p className="font-montserrat-regular text-[16px] sm:text-[18px] text-black max-w-3xl mt-8">
          Pure, chemical-free products grown without GMOs or harmful pesticides,
          carefully sourced from farmers who value your health and the planet's
          well-being.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 max-w-6xl">
          {[
            {
              img: ic1,
              title: "No harmful chemicals",
              desc: "Just the goodness of nature",
            },
            {
              img: ic2,
              title: "Sustainably sourced",
              desc: "Supporting eco-friendly farming practices",
            },
            {
              img: ic3,
              title: "Packed with nutrients",
              desc: "To fuel your body with everything it needs",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center bg-green-50 p-10 sm:p-12 rounded-lg shadow-sm hover:shadow-md transition"
            >
              <div className="w-24 sm:w-28 h-24 sm:h-28 flex items-center justify-center">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col items-center mt-8 text-center">
                <span className="font-montserrat-bold text-[18px] text-green-900">
                  {item.title}
                </span>
                <span className="font-montserrat-regular text-[16px] sm:text-[18px] mt-2 max-w-[240px] text-gray-700">
                  {item.desc}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Us */}
      <section className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 px-6 md:px-12 py-16">
        <div className="flex-1 flex justify-center">
          <img
            src={aboutusimage}
            alt="vegetables"
            className="rounded-md w-full max-w-[500px] object-cover"
          />
        </div>

        <div className="flex-1 max-w-xl text-center lg:text-left">
          <p className="font-montserrat-bold text-[16px] sm:text-[18px] text-[#84AA2E] mb-2">
            About Us
          </p>
          <h2 className="font-abhaya-semibold text-green-950 leading-tight text-[36px] sm:text-[48px] md:text-[60px] mb-6">
            Your Source For Fresh Organic Goodness
          </h2>
          <p className="font-montserrat-regular text-[16px] sm:text-[18px] text-gray-700">
            At Druva Farms, we’re passionate about bringing you the purest,
            freshest, and healthiest organic vegetables, fruits, and grocery
            items. Our mission is simple: to make organic living more
            accessible, convenient, and enjoyable for everyone.
          </p>
          <button className="font-montserrat-bold text-[14px] sm:text-[16px] bg-[#52A235] px-6 sm:px-8 py-3 sm:py-4 rounded-bl-3xl rounded-tr-3xl mt-6 text-white hover:bg-[#3E7A29] transition">
            DISCOVER MORE
          </button>
        </div>
      </section>

      {/* Go Organic Section */}
      <section className="max-w-6xl mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-8 px-6 md:px-12 py-16">
        <div className="flex-1 max-w-xl text-center lg:text-left">
          <h2 className="font-abhaya-semibold text-green-950 leading-tight text-[36px] sm:text-[48px] md:text-[60px]">
            Go Organic.
            <br className="hidden sm:block" /> Feel The Difference.
          </h2>
          <p className="font-montserrat-regular text-[16px] sm:text-[18px] text-gray-700 mt-6">
            We care about your health and the planet. That’s why our certified
            organic products meet the highest standards for purity and safety.
            Switching to organic isn’t just about eating better — it’s a
            lifestyle choice for a healthier you and a greener world.
          </p>
        </div>

        <div className="flex-1 flex justify-center">
          <img
            src={cabbagecarrot}
            alt="cabbage and carrot"
            className="rounded-md w-full max-w-[500px] object-cover"
          />
        </div>
      </section>

      {/* Blog Section */}
      <section className="bg-gray-100 flex flex-col items-center justify-center w-full py-16 px-6 md:px-12">
        <div className="max-w-6xl flex flex-col items-center text-center gap-6">
          <h2 className="font-abhaya-semibold text-green-950 leading-none text-[36px] sm:text-[48px] md:text-[60px]">
            Latest Blog Post & Update Articles
          </h2>
          <p className="font-montserrat-regular text-[16px] sm:text-[18px] max-w-3xl text-gray-800">
            Discover expert insights, organic lifestyle tips, and inspiring
            stories from Druva Farms to help you live naturally and sustainably.
          </p>
        </div>

        <div className="max-w-7xl mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { img: blog1, title: "The Hidden Power Of Organic Greens:" },
            {
              img: blog2,
              title: "Reasons Why Organic Fruits Are Worth Every Bite:",
            },
            {
              img: blog3,
              title:
                "Organic Fruits. Healthy Living. Clean & Eco-Friendly Choices.",
            },
          ].map((b, i) => (
            <div
              key={i}
              className="flex flex-col gap-6 items-center bg-white rounded-lg shadow-sm hover:shadow-md p-4 transition"
            >
              <img
                src={b.img}
                alt={b.title}
                className="rounded-md w-full h-auto object-cover"
              />
              <div className="flex flex-col items-center text-center gap-2">
                <span className="font-abhaya-semibold text-[20px] sm:text-[22px] text-green-950">
                  {b.title}
                </span>
                <a
                  href="#"
                  className="font-montserrat-bold text-[16px] text-[#52A235] hover:text-green-800 transition"
                >
                  Read more →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
