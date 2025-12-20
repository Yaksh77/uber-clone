import React, { useContext, useState } from "react";
import uber from "../assets/Uber-Logo.png";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { UserDataContext } from "../context/userContext";

function UserSignup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [userData, setUserData] = useState({});
  const { user, setUser } = useContext(UserDataContext);
  const navigate = useNavigate();

  const newUser = {
    fullname: { firstname: firstName, lastname: lastName },
    email,
    password,
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await axios.post(
      `${import.meta.env.VITE_BASE_URL}/user/register`,
      newUser,
      {
        withCredentials: true,
      }
    );

    console.log(response.data);

    if (response.status === 201) {
      setUser(response.data.user);
      localStorage.setItem("token", response.data.token);
      navigate("/home");
    }

    setEmail("");
    setPassword("");
    setFirstName("");
    setLastName("");
  };

  return (
    <div className="p-7 h-screen flex flex-col justify-between">
      <div>
        <img src={uber} alt="" className="w-16 mb-10" />
        <form onSubmit={handleSubmit}>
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
            Create Account
          </button>
          <p className="text-center">
            Already have an account?
            <Link className="text-blue-600" to={"/login"}>
              Login here
            </Link>
          </p>
        </form>
      </div>
      <div>
        <p className="text-[6px] leading-tight">
          By proceeding, you agree to our User Agreement and Privacy Policy
        </p>
      </div>
    </div>
  );
}

export default UserSignup;
