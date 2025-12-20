import React, { useContext, useState } from "react";
import uber from "../assets/Uber-Logo.png";
import { Link, useNavigate } from "react-router-dom";
import { CaptainDataContext } from "../context/CaptainContext";
import axios from "axios";

function CaptainSignup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [color, setColor] = useState("");
  const [capactiy, setCapactiy] = useState("");
  const [vehicleType, setVehicleType] = useState("");
  const [plate, setPlate] = useState("");
  const { captain, setCaptain } = useContext(CaptainDataContext);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const captainData = {
        fullname: {
          firstname: firstName,
          lastname: lastName,
        },
        email,
        password,
        vehicle: {
          color,
          plate,
          capacity: Number(capactiy),
          vehicleType,
        },
      };

      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/captain/register`,
        captainData,
        { withCredentials: true }
      );

      if (response.status === 201) {
        setCaptain(response.data.captain);
        localStorage.setItem("token", response.data.token);
        navigate("/captain-home");
      }
    } catch (error) {
      console.error(error.response?.data);
    }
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

          <h3 className="text-base font-medium mb-2 ">
            Enter Vehicle Information
          </h3>
          <div className="flex gap-4">
            <input
              type="text"
              required
              placeholder="Vehicle Color"
              className="bg-[#eeeeee] mb-5 w-1/2 rounded px-4 py-2 border text-lg placeholder:text-base"
              value={color}
              onChange={(e) => setColor(e.target.value)}
            />

            <input
              type="number"
              required
              placeholder="Vehicle Capacity"
              className="bg-[#eeeeee] mb-5 w-1/2 rounded px-4 py-2 border text-lg placeholder:text-base"
              value={capactiy}
              onChange={(e) => setCapactiy(e.target.value)}
            />
          </div>
          <div className="flex gap-4 mb-5">
            <input
              type="text"
              required
              placeholder="Vehicle Plate"
              className="bg-[#eeeeee] w-1/2 rounded px-4 py-2 border text-lg placeholder:text-base"
              value={plate}
              onChange={(e) => setPlate(e.target.value)}
            />

            <select
              className="bg-[#eeeeee] rounded px-4 py-2 border w-full text-lg placeholder:text-base"
              value={vehicleType}
              onChange={(e) => setVehicleType(e.target.value)}
            >
              <option value="">Select Vehicle Type</option>
              <option value="car">Car</option>
              <option value="auto">Auto</option>
              <option value="motorcycle">Motorcycle</option>
            </select>
          </div>

          <button className="bg-[#111] text-white mb-3 rounded px-4 py-2 w-full text-lg placeholder:text-base">
            Create Captain Account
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
