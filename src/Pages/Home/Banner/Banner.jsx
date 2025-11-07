import React from "react";
import "./banner.css";
import "../../../index.css";

const Banner = () => {
  return (
    <div className="banner-bg h-[calc(100vh-20vh)]">
      <div className="text-white w-5/12 mx-auto flex flex-col justify-center h-[80vh]">
        <h1 className="rancho-regular text-5xl font-bold">
          Would you like a Cup of Delicious Coffee?
        </h1>
        <p className="text-xl my-5">
          It's coffee time - Sip & Savor - Relaxation in every sip! Get the
          nostalgia back!! Your companion of every moment!!! Enjoy the beautiful
          moments and make them memorable.
        </p>

        <div>
            <button className="bg-secondary text-primary text-2xl rounded-2xl text-left rancho-regular py-4 px-3.5 cursor-pointer">Learn More</button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
