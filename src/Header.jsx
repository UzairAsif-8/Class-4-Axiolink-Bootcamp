import React from "react";
import image from "./assets/Nature-bg.jpg";
function Header() {
  return (
    <>
      <div>
        <img className="h-[100vh] w-[100vw]" src={image} alt="Header Image" />
        <h1 className="absolute inset-0 text-8xl text-white text-center pt-10 p-20 font-extrabold">
          In every Walk with nature, one recieves far mre than he seeks
        </h1>
        <p className="absolute inset-0  text-white text-center pt-90 p-30 ">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati
          nulla veniam nesciunt distinctio dolore, voluptate aliquam ullam
          voluptatem, aliquid fugit nam. Sapiente eaque alias doloribus itaque,
          fugit consequatur non natus?
        </p>
        <div className="absolute text-white inset-0 mt-110 pl-[40%] ">
          <button className="border-1  border-gray-100 bg-white/10 px-6 py-3 mr-10 rounded-2xl">
            About Us
          </button>
          <button className="border-1  border-gray-100 bg-white/10 px-6 py-3 rounded-2xl">
            Explore More
          </button>
        </div>
      </div>
    </>
  );
}

export default Header;
