"use client";

import { useState } from "react";

export default function MetroMap() {
  const stations = [
    { name: "aluva", x: "54%", y: "7%", supervisor: "Rahul Menon" },
    { name: "pulinchodu", x: "53%", y: "11%", supervisor: "Anoop P." },
    { name: "companypady", x: "51.4%", y: "14%", supervisor: "Deepak S." },
    { name: "ambattukavu", x: "51.6%", y: "16.6%", supervisor: "Nikhil Raj" },
    { name: "muttom", x: "49.6%", y: "18%", supervisor: "Arya Menon" },
    { name: "kalamassery", x: "46.3%", y: "21.9%", supervisor: "Sajith K." },
    { name: "cochin university", x: "44.1%", y: "24.5%", supervisor: "Sreenath R." },
    { name: "pathadipalam", x: "42.1%", y: "26.7%", supervisor: "Merin Joseph" },
    { name: "edappally", x: "39.7%", y: "29.0%", supervisor: "Arun M." },
    { name: "changampuzha park", x: "38.1%", y: "32.3%", supervisor: "Dilshad P." },
    { name: "palarivattom", x: "36.6%", y: "35.7%", supervisor: "Sreejith V." },
    { name: "jawaharlal nehru stadium", x: "35.3%", y: "39.9%", supervisor: "Fayaz Ali" },
    { name: "kaloor", x: "34.4%", y: "43.7%", supervisor: "Rohit Krishna" },
    { name: "north town hall", x: "33.3%", y: "67.1%", supervisor: "Vinu N." },
    { name: "mg road", x: "30.1%", y: "70.1%", supervisor: "Christy Varghese" },
    { name: "maharaja's college", x: "27.3%", y: "73.2%", supervisor: "Ananya Devi" },
    { name: "ernakulam south", x: "25.4%", y: "77.0%", supervisor: "Sreenath K." },
    { name: "kadavanthra", x: "25.2%", y: "79.9%", supervisor: "Lakshmi B." },
    { name: "elamkulam", x: "26.8%", y: "83.1%", supervisor: "Vishnu P." },
    { name: "vyttila", x: "31.3%", y: "85.2%", supervisor: "Kiran Raj" },
    { name: "thaikoodam", x: "35.7%", y: "86.3%", supervisor: "Harish M." },
    { name: "petta", x: "40.2%", y: "83.7%", supervisor: "Jishnu Bose" },
  ];

  const [selectedStation, setSelectedStation] = useState<any>(null);

  // ---- API INTEGRATION ----
  async function handleStationClick(station: any) {
    try {
      console.log("Fetching alerts for station:", station.name);
      const res = await fetch(`/api/station-alerts?station=${encodeURIComponent(station.name)}`);
      const data = await res.json();
      
      console.log("API Response:", data);

      setSelectedStation({
        ...station,
        alerts: data.alerts || [],
        debug: data.debug // Include debug info for troubleshooting
      });
    } catch (error) {
      console.error("Error fetching alerts:", error);
      setSelectedStation({
        ...station,
        alerts: [],
      });
    }
  }

  return (
    <div className="w-full flex justify-center py-10 bg-gray-100 min-h-screen">
      <div className="relative w-[900px] shadow-xl rounded-lg overflow-hidden bg-white">
        {/* MAP IMAGE */}
        <img
          src="/metro-map.png"
          alt="Kochi Metro Map"
          className="w-full h-auto select-none"
        />

        {/* STATION MARKERS */}
        {stations.map((station) => (
          <div
            key={station.name}
            onClick={() => handleStationClick(station)}
            className="absolute w-4 h-4 rounded-full cursor-pointer border-2 border-white bg-blue-600 hover:scale-150 hover:shadow-xl transition duration-300"
            style={{
              left: station.x,
              top: station.y,
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}

        {/* SIDE PANEL */}
        <div
          className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl border-l transform transition-transform duration-300 z-[9999]
            ${selectedStation ? "translate-x-0" : "translate-x-full"}`}
        >
          {selectedStation && (
            <div className="p-5">
              <div className="flex justify-between items-center border-b pb-3">
                <h2 className="text-xl font-bold text-blue-700">{selectedStation.name}</h2>
                <button
                  onClick={() => setSelectedStation(null)}
                  className="text-2xl text-gray-500 hover:text-red-600"
                >
                  ✕
                </button>
              </div>

              <p className="mt-4 text-sm">
                <strong>Supervisor:</strong> {selectedStation.supervisor}
              </p>

              <h3 className="mt-4 font-semibold text-gray-800">🚨 Alerts</h3>

              {selectedStation.alerts.length === 0 ? (
                <p className="p-3 bg-green-100 text-green-700 rounded">
                  No active alerts
                </p>
              ) : (
                selectedStation.alerts.map((alert: any, idx: number) => (
                  <div
                    key={idx}
                    className="p-3 bg-red-50 border-l-4 border-red-500 mt-2 rounded"
                  >
                    <p className="font-semibold text-red-700">{alert.summary}</p>
                    <p className="text-sm text-gray-700">{alert.document_category}</p>
                    <p className="text-xs text-red-600 mt-1">Severity: {alert.severity_level}</p>
                  </div>
                ))
              )}

              <div className="mt-8 p-4 border border-blue-200 rounded-lg bg-blue-50 text-center">
                <p className="font-bold text-blue-700">Knowledge Graph</p>
                <p className="text-sm text-blue-600 mt-1">Coming soon…</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
