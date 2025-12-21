import React from "react";
import { FaLocationDot } from "react-icons/fa6";

function LocationSearchPanel({ setVehiclePanel, setPanelOpen }) {
  const locations = [
    "24B, Near Kapoor's cafe, Shreiyans coding school.",
    "Sector 21, Gandhinagar",
    "Iskcon Cross Road, Ahmedabad",
    "Airport Road, Ahmedabad",
  ];

  return (
    <div>
      {locations.map((location, index) => (
        <div
          key={index}
          onClick={() => {
            setPanelOpen(false);
            setVehiclePanel(true);
          }}
          className="flex items-center my-2 px-4 py-3 border border-gray-200 rounded-xl gap-4 active:border-black cursor-pointer"
        >
          <div className="bg-gray-100 h-10 w-10 flex items-center justify-center rounded-full">
            <FaLocationDot />
          </div>
          <h4 className="font-medium text-sm">{location}</h4>
        </div>
      ))}
    </div>
  );
}

export default LocationSearchPanel;
