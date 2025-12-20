import React from "react";
import uber from "../assets/Uber-Logo.png";
import { Link } from "react-router-dom";

function Start() {
  return (
    <div>
      <div className="bg-cover bg-center  bg-[url(https://images.pexels.com/photos/32080779/pexels-photo-32080779.jpeg?cs=srgb&dl=pexels-isaac-mitchell-278678383-32080779.jpg&fm=jpg)] h-screen pt-8  flex justify-between flex-col w-full ">
        <img src={uber} alt="" className="w-16 ml-8" />
        <div className="bg-white pb-7 py-5 px-4">
          <h2 className="text-3xl font-bold">Get Started with Uber</h2>
          <Link
            to={"/login"}
            className="flex w-full items-center justify-center bg-black text-white py-3 rounded-lg mt-5"
          >
            Continue
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Start;
