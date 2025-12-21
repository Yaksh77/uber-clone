import React, { useRef, useState } from "react";
import uber from "../assets/Uber-Logo.png";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import "remixicon/fonts/remixicon.css";
import { IoIosArrowDown } from "react-icons/io";
import { FaUser } from "react-icons/fa";
import LocationSearchPanel from "../components/LocationSearchPanel";
import VehiclePanel from "../components/VehiclePanel";

function Home() {
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [panelOpen, setPanelOpen] = useState(false);
  const [vehiclePanel, setVehiclePanel] = useState(false);
  const vehiclePanelRef = useRef(null);
  const panelRef = useRef(null);
  const panelCloseRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  useGSAP(() => {
    if (panelOpen) {
      gsap.to(panelRef.current, {
        height: "70%",
        opacity: 1,
        padding: 24,
        duration: 0.4,
        ease: "power3.out",
      });
      gsap.to(panelCloseRef.current, { opacity: 1, duration: 0.3 });
    } else {
      gsap.to(panelRef.current, {
        height: "0%",
        opacity: 0,
        padding: 0,
        duration: 0.35,
        ease: "power3.in",
      });
      gsap.to(panelCloseRef.current, { opacity: 0, duration: 0.2 });
    }
  }, [panelOpen]);

  useGSAP(() => {
    if (vehiclePanel) {
      gsap.to(vehiclePanelRef.current, {
        y: 0,
        duration: 0.4,
        ease: "power3.out",
      });
    } else {
      gsap.to(vehiclePanelRef.current, {
        y: "100%",
        duration: 0.35,
        ease: "power3.in",
      });
    }
  }, [vehiclePanel]);

  return (
    <div className="h-screen relative overflow-hidden bg-black">
      <img src={uber} alt="Uber" className="w-16 absolute left-5 top-5 z-20" />

      {/* Map */}
      <div className="h-screen w-screen">
        <img
          src="https://i0.wp.com/www.techjunkie.com/wp-content/uploads/2019/04/change-location-in-uber.png?w=690&ssl=1"
          alt="map"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Search Section */}
      <div className="absolute top-0 h-screen w-full flex flex-col justify-end">
        <div className="bg-white rounded-t-3xl shadow-xl p-6 h-[32%] relative">
          <h5
            ref={panelCloseRef}
            onClick={() => setPanelOpen(false)}
            className="absolute top-5 right-5 text-2xl text-gray-600 opacity-0 cursor-pointer"
          >
            <IoIosArrowDown />
          </h5>

          <h4 className="text-2xl font-semibold mb-4">Find a trip</h4>

          <form onSubmit={handleSubmit} className="relative space-y-3">
            <div className="absolute h-14 w-[3px] top-[26px] left-[22px] bg-gray-900 rounded-full"></div>

            <input
              className="bg-gray-100 pl-12 pr-4 py-3 text-base rounded-xl w-full"
              type="text"
              placeholder="Add a pick-up location"
              value={pickup}
              onClick={() => setPanelOpen(true)}
              onChange={(e) => setPickup(e.target.value)}
            />

            <input
              className="bg-gray-100 pl-12 pr-4 py-3 text-base rounded-xl w-full"
              type="text"
              placeholder="Enter your destination"
              value={destination}
              onClick={() => setPanelOpen(true)}
              onChange={(e) => setDestination(e.target.value)}
            />
          </form>
        </div>

        {/* Location Panel */}
        <div
          ref={panelRef}
          className="bg-white h-0 overflow-hidden rounded-t-3xl shadow-2xl"
        >
          <LocationSearchPanel
            setVehiclePanel={setVehiclePanel}
            setPanelOpen={setPanelOpen}
          />
        </div>
      </div>

      {/* Ride Selection Panel */}
      <div
        ref={vehiclePanelRef}
        className="fixed bottom-0 left-0 w-full bg-white px-4 pb-5 z-20 rounded-t-3xl shadow-2xl"
        style={{ transform: "translateY(100%)" }}
      >
        <VehiclePanel setVehiclePanel={setVehiclePanel} />
      </div>
    </div>
  );
}

export default Home;
