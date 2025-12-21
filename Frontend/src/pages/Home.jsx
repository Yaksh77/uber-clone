import React, { useRef, useState } from "react";
import uber from "../assets/Uber-Logo.png";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import "remixicon/fonts/remixicon.css";
import { IoIosArrowDown } from "react-icons/io";
import LocationSearchPanel from "../components/LocationSearchPanel";
import VehiclePanel from "../components/VehiclePanel";
import ConfirmRide from "../components/ConfirmRide";
import LookingForDriver from "../components/LookingForDriver";
import WaitingForDriver from "../components/WaitingForDriver";

function Home() {
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [panelOpen, setPanelOpen] = useState(false);
  const [vehiclePanel, setVehiclePanel] = useState(false);
  const [confirmRidePanel, setConfirmRidePanel] = useState(false);
  const [selectedRide, setSelectedRide] = useState(null);
  const [lookingForDriver, setLookingForDriver] = useState(false);
  const [waitingForDriver, setWaitingForDriver] = useState(false);
  const waitingForDriverRef = useRef(null);
  const lookingForDriverRef = useRef(null);
  const vehiclePanelRef = useRef(null);
  const panelRef = useRef(null);
  const panelCloseRef = useRef(null);
  const confirmRidePanelRef = useRef(null);

  const driver = {
    name: "Rakesh Kumar",
    photo: "https://randomuser.me/api/portraits/men/32.jpg",
    vehicleName: "Swift Dzire",
    vehicleColor: "White",
    vehicleNumber: "GJ 01 AB 2345",
    eta: 3,
  };

  const rides = [
    {
      id: "bike",
      name: "Moto",
      capacity: 1,
      time: "1 min",
      price: "₹79.50",
      img: "https://cdn-icons-png.flaticon.com/512/2972/2972185.png",
      desc: "Quick & affordable bike rides",
    },
    {
      id: "auto",
      name: "Auto",
      capacity: 3,
      time: "2 mins",
      price: "₹99.00",
      img: "https://tse4.mm.bing.net/th/id/OIP.gERohywpalGF3NjolmHt5wHaE7?pid=Api&P=0&h=180",
      desc: "Budget-friendly auto rides",
    },
    {
      id: "car",
      name: "UberGo",
      capacity: 4,
      time: "3 mins",
      price: "₹139.89",
      img: "https://static.vecteezy.com/system/resources/previews/014/271/068/original/isometric-vehicle-3d-render-png.png",
      desc: "Affordable, compact rides",
    },
  ];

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

  useGSAP(() => {
    if (confirmRidePanel) {
      gsap.to(confirmRidePanelRef.current, {
        y: 0,
        duration: 0.4,
        ease: "power3.out",
      });
    } else {
      gsap.to(confirmRidePanelRef.current, {
        y: "100%",
        duration: 0.35,
        ease: "power3.in",
      });
    }
  }, [confirmRidePanel]);

  useGSAP(() => {
    if (lookingForDriver) {
      gsap.to(lookingForDriverRef.current, {
        y: 0,
        duration: 0.4,
        ease: "power3.out",
      });
    } else {
      gsap.to(lookingForDriverRef.current, {
        y: "100%",
        duration: 0.35,
        ease: "power3.in",
      });
    }
  }, [lookingForDriver]);

  useGSAP(() => {
    if (waitingForDriver) {
      gsap.to(waitingForDriverRef.current, {
        y: 0,
        duration: 0.4,
        ease: "power3.out",
      });
    } else {
      gsap.to(waitingForDriverRef.current, {
        y: "100%",
        duration: 0.35,
        ease: "power3.in",
      });
    }
  }, [waitingForDriver]);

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
        <VehiclePanel
          rides={rides}
          selectedRide={selectedRide}
          setSelectedRide={setSelectedRide}
          setConfirmRidePanel={setConfirmRidePanel}
          setVehiclePanel={setVehiclePanel}
        />
      </div>

      <div
        ref={confirmRidePanelRef}
        className="fixed bottom-0 left-0 w-full z-30"
        style={{ transform: "translateY(100%)" }}
      >
        <ConfirmRide
          rides={rides}
          selectedRide={selectedRide}
          pickup={pickup}
          destination={destination}
          setConfirmRidePanel={setConfirmRidePanel}
          setLookingForDriver={setLookingForDriver}
        />
      </div>
      <div
        className="fixed bottom-0 left-0 w-full z-30"
        style={{ transform: "translateY(100%)" }}
      >
        <ConfirmRide
          rides={rides}
          selectedRide={selectedRide}
          pickup={pickup}
          destination={destination}
          setConfirmRidePanel={setConfirmRidePanel}
        />
      </div>
      <div
        ref={lookingForDriverRef}
        className="fixed bottom-0 left-0 w-full z-40"
        style={{ transform: "translateY(100%)" }}
      >
        <LookingForDriver
          selectedRide={selectedRide}
          pickup={pickup}
          destination={destination}
          setWaitingForDriver={setWaitingForDriver}
        />
      </div>
      <div
        ref={waitingForDriverRef}
        className="fixed bottom-0 left-0 w-full z-50"
        style={{ transform: "translateY(100%)" }}
      >
        <WaitingForDriver
          pickup={pickup}
          destination={destination}
          selectedRide={selectedRide}
          driver={driver}
        />
      </div>
    </div>
  );
}

export default Home;
