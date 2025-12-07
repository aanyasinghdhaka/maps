"use client";

import { useState } from "react";

export default function MetroMap() {
  // --- ALL 22 STATIONS WITH ACCURATE POSITIONS ---
 const stations = [
  { name: "Aluva", x: "54%", y: "7%", supervisor: "Rahul Menon", alerts: [] },
  { name: "Pulinchodu", x: "53%", y: "11%", supervisor: "Anoop P.", alerts: [] },
  { name: "Companypady", x: "51.4%", y: "14%", supervisor: "Deepak S.", alerts: [] },
  { name: "Ambattukavu", x: "51.6%", y: "16.6%", supervisor: "Nikhil Raj", alerts: [] },
  { name: "Muttom", x: "49.6%", y: "18%", supervisor: "Arya Menon", alerts: [] },
  { name: "Kalamassery", x: "46.3%", y: "21.9%", supervisor: "Sajith K.", alerts: [] },
  { name: "Cochin University", x: "44.1%", y: "24.5%", supervisor: "Sreenath R.", alerts: [] },
  { name: "Pathadipalam", x: "42.1%", y: "26.7%", supervisor: "Merin Joseph", alerts: [] },
  { name: "Edappally", x: "39.7%", y: "29.0%", supervisor: "Arun M.", alerts: [] },
  { name: "Changampuzha Park", x: "38.1%", y: "32.3%", supervisor: "Dilshad P.", alerts: [] },
  { name: "Palarivattom", x: "36.6%", y: "35.7%", supervisor: "Sreejith V.", alerts: [] },
  { name: "Jawaharlal Nehru Stadium", x: "35.3%", y: "39.9%", supervisor: "Fayaz Ali", alerts: [] },
  { name: "Kaloor", x: "34.4%", y: "43.7%", supervisor: "Rohit Krishna", alerts: [] },
  { name: "North Town Hall", x: "33.3%", y: "67.1%", supervisor: "Vinu N.", alerts: [] },
  { name: "MG Road", x: "30.1%", y: "70.1%", supervisor: "Christy Varghese", alerts: [] },
  { name: "Maharaja's College", x: "27.3%", y: "73.2%", supervisor: "Ananya Devi", alerts: [] },
  { name: "Ernakulam South", x: "25.4%", y: "77.0%", supervisor: "Sreenath K.", alerts: [] },
  { name: "Kadavanthra", x: "25.2%", y: "79.9%", supervisor: "Lakshmi B.", alerts: [] },
  { name: "Elamkulam", x: "26.8%", y: "83.1%", supervisor: "Vishnu P.", alerts: [] },
  { name: "Vyttila", x: "31.3%", y: "85.2%", supervisor: "Kiran Raj", alerts: [] },
  { name: "Thaikoodam", x: "35.7%", y: "86.3%", supervisor: "Harish M.", alerts: [] },
  { name: "Petta", x: "40.2%", y: "83.7%", supervisor: "Jishnu Bose", alerts: [] },
];
  const [selectedStation, setSelectedStation] = useState<any>(null);

  return (
    <div className="w-full flex justify-center py-10">
      <div className="relative w-[900px] shadow-lg rounded-lg overflow-hidden"> 
        {/* Added shadow and rounded corners to the map container for a cleaner look */}

        {/* Base Map Image */}
        <img
          src="/metro-map.png"
          alt="Kochi Metro Map"
          className="w-full h-auto select-none"
        />

        {/* Station Markers */}
        {stations.map((station) => (
          <div
            key={station.name}
            onClick={() => setSelectedStation(station)}
            // 2. MARKER HOVER EFFECT: Added scale on hover and duration for smooth transition
            className={`absolute w-4 h-4 rounded-full cursor-pointer border-2 border-white transition duration-300 hover:scale-150 hover:shadow-xl
              ${
                station.alerts.length > 0
                  ? "bg-red-600 animate-pulse"
                  : "bg-blue-600" // Changed default color to Blue for a metro theme
              }`}
            style={{
              left: station.x,
              top: station.y,
              transform: "translate(-50%, -50%)",
            }}
          >
            {/* Simple pulsing ring for alert stations */}
            {station.alerts.length > 0 && (
                <span className="absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75 animate-ping"></span>
            )}
          </div>
        ))}

        {/* --- SIDE PANEL --- */}
        <div
          className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl border-l border-gray-300 transform transition-transform duration-300 z-[9999]
            ${selectedStation ? "translate-x-0" : "translate-x-full"}`}
        >
          {selectedStation && (
            <div className="p-5 h-full overflow-y-auto">
              {/* 3. SIDE PANEL HEADER: Used padding and bolder text */}
              <div className="flex justify-between items-center mb-4 pb-3 border-b-2 border-blue-100"> 
                <h2 className="text-xl font-extrabold text-blue-700">{selectedStation.name} Station</h2>
                <button
                  onClick={() => setSelectedStation(null)}
                  className="text-gray-500 hover:text-red-500 text-2xl font-bold"
                >
                  ✕
                </button>
              </div>

              <p className="text-sm mb-4 p-2 bg-gray-50 rounded">
                <span className="font-semibold text-gray-800">Supervisor:</span> {selectedStation.supervisor}
              </p>

              <h3 className="text-md font-bold mb-2 text-gray-800">🚨 Active Alerts</h3>

              {selectedStation.alerts.length === 0 ? (
                <div className="p-3 bg-green-100 text-green-700 rounded-md border border-green-200 text-sm">
                    No active alerts
                </div>
              ) : (
                // 4. ALERT STYLING: Improved visual look for alerts
                selectedStation.alerts.map((alert: any, index: number) => (
                  <div
                    key={index} // Changed key to index to avoid potential console warning if alert.id is missing
                    className="p-3 bg-red-50 border-l-4 border-red-500 rounded-md mb-2 shadow-sm"
                  >
                    <p className="text-sm font-semibold text-red-700">{alert.type}</p>
                    <p className="text-sm text-gray-800">{alert.message}</p>
                    {/* Assuming alert.priority is a string like "High" or similar */}
                    {alert.priority && (
                       <p className="text-xs text-red-600 mt-1">Priority: {alert.priority}</p>
                    )}
                  </div>
                ))
              )}
              
              {/* 5. FUTURE-PROOF PLACEHOLDER: Clear section for upcoming features */}
              <div className="mt-8 p-4 text-center border-2 border-dashed border-blue-300 bg-blue-50 rounded-lg">
                  <p className="font-bold text-blue-800">Patram Infinity Features</p>
                  <p className="text-sm text-blue-600 mt-1">
                    Schedule and Knowledge Graph data coming soon.
                  </p>
              </div>
            </div>
          )}
        </div>


      </div>
    </div>
  );
}