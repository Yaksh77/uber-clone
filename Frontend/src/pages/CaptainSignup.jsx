import React, { useState } from "react";
import uber from "../assets/Uber-Logo.png";
import { Link } from "react-router-dom";

function CaptainSignup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [userData, setUserData] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUserData({
      email,
      password,
      fullName: { firstName: firstName, lastName: lastName },
    });

    setEmail("");
    setPassword("");
    setFirstName("");
    setLastName("");
  };

  return (
    <div className="p-7 h-screen flex flex-col justify-between">
      <div>
        <img src={uber} alt="" className="w-16 mb-10" />
        <form>
          <h3 className="text-base font-medium mb-2 ">What's your name</h3>
          <div className="flex gap-4 mb-5">
            <input
              type="text"
              required
              placeholder="First name"
              className="bg-[#eeeeee]  w-1/2 rounded px-4 py-2 border  text-base placeholder:text-sm"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
            <input
              type="text"
              required
              placeholder="Last name"
              className="bg-[#eeeeee]  w-1/2 rounded px-4 py-2 border  text-base placeholder:text-sm"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>

          <h3 className="text-base font-medium mb-2">What's your email</h3>
          <input
            type="email"
            required
            placeholder="email@exampl.com"
            className="bg-[#eeeeee] mb-5 rounded px-4 py-2 border w-full text-base placeholder:text-base"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <h3 className="text-base font-medium mb-2">Enter Password</h3>
          <input
            type="password"
            required
            placeholder="password"
            className="bg-[#eeeeee] mb-5 rounded px-4 py-2 border w-full text-lg placeholder:text-base"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="bg-[#111] text-white mb-3 rounded px-4 py-2 w-full text-lg placeholder:text-base">
            Login
          </button>
          <p className="text-center">
            Already have an account?
            <Link className="text-blue-600" to={"/captain-login"}>
              Login here
            </Link>
          </p>
        </form>
      </div>
      <div>
        <p className="text-[6px] leading-tight">
          This is protected bt uber and the terms and conditions apply{" "}
          <span className="underline">Google Privacy Policy</span>
        </p>
      </div>
    </div>
  );
}

export default CaptainSignup;
