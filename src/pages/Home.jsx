// import Header from "../components/Header"
// // import banner from "../assets/druva-farm/images/banner-as-whole.jpg"
// import banner from "../assets/druva-farm/images/banner1.webp"

// export default function Home() {
//     return (
//       <main className="">
//         <Header></Header>

//         <section
//       className="relative h-[80vh] bg-cover bg-center flex items-center px-6 md:px-16 top-24"
//       style={{ backgroundImage: `url(${banner})` }}
//     >

//       <div className="relative z-10 text-white max-w-3xl mt-16 left-16 bottom-16">
//         <h1 className="font-abhaya-extrabold text-[88px] font-extrabold leading-tight text-[#84AA2E]">
//           Organic Food<br />For A Golden Life.
//         </h1>
//         <p className="font-montserrat-regular mt-2 text-[18px] text-gray-800">
//           From sustainable farms to your kitchen, we bring you food that cares for you, 
//           for farmers, and for the planet.
//         </p>
//         <p className="font-montserrat-regular text-[18px] mt-2 text-gray-800">
//           Choose organic, and be part of a movement towards a greener, healthier world.
//         </p>
//       </div>


//     </section>

//         <span className="font-abhaya-semibold">Why Choose Organic?</span>


//       </main>
//     )
//   }



import Header from "../components/Header";
import banner from "../assets/druva-farm/images/banner1.webp";

import aboutusimage from "../assets/druva-farm/images/image5.jpg"
import cabbagecarrot from "../assets/druva-farm/images/cabbagecarrot.jpg"

import blog1 from "../assets/druva-farm/images/blog1.jpg"
import blog2 from "../assets/druva-farm/images/blog2.jpg"
import blog3 from "../assets/druva-farm/images/blog3.jpg"

export default function Home() {
    return (
        <main className="bg-white min-h-screen">
            {/* Fixed Navbar */}
            <Header />

            {/* Hero Section */}
            <section
                className="relative min-h-[85vh] flex items-center bg-cover bg-center px-6 md:px-16 pt-[96px]"
                style={{ backgroundImage: `url(${banner})` }}
            >


                {/* Text Content */}
                <div className="relative z-10 max-w-3xl text-left left-16">
                    <h1 className="font-abhaya-extrabold text-[64px] md:text-[88px] leading-none text-[#84AA2E]">
                        Organic Food<br />For A Golden Life.
                    </h1>
                    <p className="font-montserrat-regular mt-4 text-[18px] text-gray-800">
                        From sustainable farms to your kitchen, we bring you food that cares for you,
                        for farmers, and for the planet.
                    </p>
                    <p className="font-montserrat-regular text-[18px] mt-2 text-gray-800">
                        Choose organic, and be part of a movement towards a greener, healthier world.
                    </p>
                </div>
            </section>

            <section className="py-16 px-6 md:px-16 flex flex-col items-center justify-center">
                <h2 className="font-abhaya-semibold text-3xl text-green-950 mb-2 text-[60px]">
                    Why Choose Organic?
                </h2>
                <p className="font-montserrat-bold text-[18px] text-[#84AA2E] max-w-2xl">
                    Pure, Safe, and  Nurtrient-Rich
                </p>
                <p className="font-montserrat-regular text-[18px] text-black max-w-4xl text-center mt-8">Pure, chemical-free products grown without GMOs or harmful pesticides, carefully sourced from farmers who value your health and the planet's well-being.</p>

                <div className="grid grid-cols-3 max-w-6xl gap-6 mt-8">
                    <div className="flex flex-col items-center bg-green-100 px-32 py-8 rounded-md">
                        <div className="w-32 h-32 bg-green-800 rounded-full"><img src="" alt="" /></div>
                        <div className="flex flex-col gap-2 items-center mt-8">
                            <span className="font-montserrat-bold text-[18px]">No harmful chemicals</span>
                            <span className="font-montserrat-regular text-[18px] w-72 text-center">Just the goodness of nature</span>
                        </div>
                    </div>
                    <div className="flex flex-col items-center bg-green-100 px-32 py-8 rounded-md">
                        <div className="w-32 h-32 bg-green-800 rounded-full"><img src="" alt="" /></div>
                        <div className="flex flex-col gap-2 items-center mt-8">
                            <span className="font-montserrat-bold text-[18px]">Sustainably sourced</span>
                            <span className="font-montserrat-regular text-[18px] w-72 text-center">Supporting eco-friendly farming practices</span>
                        </div>
                    </div>
                    <div className="flex flex-col items-center bg-green-100 px-32 py-8 rounded-md">
                        <div className="w-32 h-32 bg-green-800 rounded-full"><img src="" alt="" /></div>
                        <div className="flex flex-col gap-2 items-center mt-8">
                            <span className="font-montserrat-bold text-[18px]">Packed with nutrients</span>
                            <span className="font-montserrat-regular text-[18px] w-72 text-center">To fuel your body with everything it needs</span>
                        </div>
                    </div>
                </div>

            </section>

            <section className="max-w-6xl flex items-center m-auto justify-between gap-6">
                <div>
                    <img src={aboutusimage} alt="vegetables" width={512} />
                </div>

                <div className="max-w-xl">

                    <div className="flex flex-col gap-6">
                        <div className="flex flex-col gap-4">

                            <span className="font-montserrat-bold text-[18px] text-[#84AA2E]">About us</span>

                            <h2 className="font-abhaya-semibold text-green-950 leading-none text-[60px]">
                                Your Source For Fresh Organic Goodness
                            </h2>
                        </div>

                        <div className="">
                            <p className="font-montserrat-regular text-[18px]">At Druva Farms, we’re passionate about bringing you the purest, freshest, and healthiest organic vegetables, fruits, and grocery items available. Our mission is simple: to make organic living more accessible, convenient, and enjoyable for everyone.</p>

                            <button className="font-montserrat-bold text-[14px] bg-[#52A235] px-8 py-4 rounded-bl-4xl rounded-tr-4xl mt-4 text-white">DISCOVER MORE</button>
                        </div>
                    </div>
                </div>

            </section>

            <section className="max-w-6xl flex items-center m-auto justify-between gap-6 mt-8">
                <div className="flex flex-col max-w-xl gap-8">

                    <div className="flex flex-col gap-4">
                        <h2 className="font-abhaya-semibold text-green-950 leading-none text-[60px]">
                            Go Organic.
                        </h2>
                        <h2 className="font-abhaya-semibold text-green-950 leading-none text-[60px]">Feel The  Difference</h2>
                    </div>
                    <div>
                        <p className="font-montserrat-regular text-[18px] ">We care about your health and the planet. That’s why our certified organic products meet the highest standards for purity and safety. Switching to organic isn’t just about eating better — it’s a lifestyle choice for a healthier you and a greener world. </p>
                    </div>
                </div>
                <div>
                    <img src={cabbagecarrot} alt="cabbage and carrot" />
                </div>
            </section>

            <section className="mt-32 flex flex-col items-center justify-center gap-6">
                <div className=" flex flex-col items-center justify-center gap-6">

                <span  className="font-abhaya-semibold text-green-950 leading-none text-[60px]">Latest Blog Post & Update Articles</span>

                <p className="font-montserrat-regular text-center text-[18px] max-w-4xl text-gray-800">Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic delectus illo maiores aliquid minus, iusto explicabo? Voluptatibus accusantium et saepe, magnam laudantium debitis! Doloribus.</p>
                </div>
                <div>
                    <div><img src={blog1} alt="" />
                    <div><span>Hello</span>
                    <a href="#">Read more</a></div></div>
                </div>
            </section>

        </main>
    );
}
