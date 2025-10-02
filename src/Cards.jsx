import React from "react";
import img from "./assets/Nature-1.jpg";
function Cards({ heading, img }) {
  return (
    <>
      <div>
        <div className="h-80 mx-auto m-10 w-[80%] border-1 border-gray-300 rounded-2xl">
          <img
            className="w-full h-[40%] object-cover rounded-t-2xl"
            src={img}
            alt="img 1"
          />
          <h1 className="text-black font-bold text-5xl text-center pb-3">
            {heading}
          </h1>
          <p className="text-gray-500 text-center pb-3">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sit optio
            fugit accusantium rerum perspiciatis, laborum quis deserunt labore
            dolor et deleniti provident at quas sunt odit sequi voluptatibus
            unde a.
          </p>
          <button className="border-1  ml-100 text-white border-gray-500 bg-green-800 px-6 py-3 rounded-2xl hover:bg-white hover:text-green-800">
            Explore More
          </button>
        </div>
      </div>
    </>
  );
}

export default Cards;
