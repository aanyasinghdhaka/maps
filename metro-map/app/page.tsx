"use client";

import { useState } from "react";

// --- TYPES ---
interface Alert {
  type: string;
  message: string;
  priority?: "High" | "Medium" | "Low";
}

interface Station {
  name: string;
  x: string;
  y: string;
  supervisor: string;
  alerts: Alert[];
}

export default function MetroMap() {
  // --- DATA (Coordinates Unchanged) ---
  const stations: Station[] = [
    { name: "Aluva", x: "54%", y: "9%", supervisor: "Rahul Menon", alerts: [] },
    { name: "Pulinchodu", x: "53%", y: "12%", supervisor: "Anoop P.", alerts: [] },
    { name: "Companypady", x: "51.4%", y: "16%", supervisor: "Deepak S.", alerts: [] },
    { name: "Ambattukavu", x: "50%", y: "19.6%", supervisor: "Nikhil Raj", alerts: [] },
    { name: "Muttom", x: "48.6%", y: "23.3%", supervisor: "Arya Menon", alerts: [] },
    { name: "Kalamassery", x: "43.3%", y: "28.9%", supervisor: "Sajith K.", alerts: [] },
    { name: "Cochin University", x: "41.1%", y: "31.5%", supervisor: "Sreenath R.", alerts: [] },
    { name: "Pathadipalam", x: "40%", y: "35.5%", supervisor: "Merin Joseph", alerts: [] },
    { name: "Edappally", x: "36.7%", y: "42.9%", supervisor: "Arun M.", alerts: [] },
    { name: "Changampuzha Park", x: "34.8%", y: "46.8%", supervisor: "Dilshad P.", alerts: [] },
    { name: "Palarivattom", x: "32%", y: "50.7%", supervisor: "Sreejith V.", alerts: [] },
    { name: "Jawaharlal Nehru Stadium", x: "31.5%", y: "55%", supervisor: "Fayaz Ali", alerts: [] },
    { name: "Kaloor", x: "30.9%", y: "58.7%", supervisor: "Rohit Krishna", alerts: [] },
    { name: "North Town Hall", x: "27.3%", y: "62.1%", supervisor: "Vinu N.", alerts: [] },
    { name: "MG Road", x: "23.1%", y: "66.1%", supervisor: "Christy Varghese", alerts: [] },
    { name: "Maharaja's College", x: "22.8%", y: "69.8%", supervisor: "Ananya Devi", alerts: [] },
    { name: "Ernakulam South", x: "24.5%", y: "73.3%", supervisor: "Sreenath K.", alerts: [] },
    { name: "Kadavanthra", x: "28.2%", y: "74.7%", supervisor: "Lakshmi B.", alerts: [] },
    { name: "Elamkulam", x: "32.8%", y: "74.8%", supervisor: "Vishnu P.", alerts: [] },
    { name: "Vyttila", x: "36.9%", y: "74.4%", supervisor: "Kiran Raj", alerts: [] },
    { name: "Thaikoodam", x: "39.7%", y: "76.5%", supervisor: "Harish M.", alerts: [] },
    { name: "Petta", x: "46.2%", y: "80.2%", supervisor: "Jishnu Bose", alerts: [] },
  ];

  const [selectedStation, setSelectedStation] = useState<Station | null>(null);

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-blue-50 py-12">
      
      {/* --- DASHBOARD WIDGET CONTAINER --- */}
      <div className="relative w-[950px] bg-white rounded-[2.5rem] shadow-2xl border border-white/50 ring-1 ring-slate-900/5 overflow-hidden">
        
        {/* Header Overlay */}
        <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-start z-10 pointer-events-none">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight">KOCHI METRO</h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Live Operations</p>
            </div>
          </div>
          {/* Legend */}
          <div className="bg-white/80 backdrop-blur-sm p-3 rounded-xl shadow-sm border border-slate-100 flex gap-4 pointer-events-auto">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
              <span className="w-3 h-3 rounded-full bg-blue-600"></span> Active
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
              <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></span> Alert
            </div>
          </div>
        </div>

        {/* --- MAP AREA --- */}
        <div className="relative bg-slate-50 group cursor-grab active:cursor-grabbing">
          {/* Map Image */}
          <img
            src="/metro-map.png"
            alt="Kochi Metro Map"
            className="w-full h-auto object-contain mix-blend-multiply opacity-90"
          />

          {/* --- INTERACTIVE MARKERS --- */}
          {stations.map((station) => {
            const hasAlert = station.alerts.length > 0;
            const isSelected = selectedStation?.name === station.name;

            return (
              <div
                key={station.name}
                onClick={() => setSelectedStation(station)}
                className="absolute group/marker z-20"
                style={{
                  left: station.x,
                  top: station.y,
                  transform: "translate(-50%, -50%)",
                }}
              >
                {/* 1. HOVER TOOLTIP (Appears on hover) */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 opacity-0 group-hover/marker:opacity-100 transition-all duration-200 transform group-hover/marker:translate-y-0 translate-y-2 pointer-events-none">
                  <div className="bg-slate-900 text-white text-xs font-bold py-1.5 px-3 rounded-lg shadow-xl whitespace-nowrap relative">
                    {station.name}
                    {/* Tiny triangle for tooltip */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900"></div>
                  </div>
                </div>

                {/* 2. THE DOT (Clickable Area) */}
                <div className={`
                  relative w-4 h-4 rounded-full border-[3px] border-white shadow-lg cursor-pointer transition-all duration-300 ease-out
                  ${isSelected ? 'scale-[2.5] z-50' : 'group-hover/marker:scale-150'}
                  ${hasAlert ? 'bg-red-500 shadow-red-500/40' : 'bg-blue-600 shadow-blue-600/40'}
                `}>
                  {/* Alert Ping */}
                  {hasAlert && (
                    <span className="absolute -inset-4 rounded-full bg-red-500 opacity-20 animate-ping"></span>
                  )}
                  {/* Subtle breathing effect for all stations */}
                  {!hasAlert && (
                    <span className="absolute -inset-1 rounded-full bg-blue-400 opacity-0 group-hover/marker:opacity-20 transition-opacity"></span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* --- GLASSMORPHIC SIDE PANEL --- */}
        <div
          className={`absolute top-0 right-0 h-full w-[400px] bg-white/80 backdrop-blur-xl shadow-2xl border-l border-white/50 transform transition-transform duration-500 cubic-bezier(0.2, 0.8, 0.2, 1) z-40
            ${selectedStation ? "translate-x-0" : "translate-x-full"}`}
        >
          {selectedStation && (
            <div className="flex flex-col h-full">
              
              {/* Panel Header */}
              <div className="p-8 pb-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-3xl font-black text-slate-800 tracking-tight">{selectedStation.name}</h2>
                    <div className="h-1 w-12 bg-blue-600 rounded-full mt-2"></div>
                  </div>
                  <button
                    onClick={() => setSelectedStation(null)}
                    className="p-2 bg-slate-100 hover:bg-red-50 hover:text-red-500 rounded-full transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                </div>
              </div>

              {/* Scrollable Body */}
              <div className="flex-1 overflow-y-auto p-8 pt-2 space-y-6">
                
                {/* Info Card */}
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-blue-200">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Supervisor</p>
                    <p className="text-lg font-bold text-slate-800">{selectedStation.supervisor}</p>
                  </div>
                </div>

                {/* Status Section */}
                <div>
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-4 flex items-center gap-2">
                    Station Status
                    <span className="flex-1 h-px bg-slate-100"></span>
                  </h3>

                  {selectedStation.alerts.length === 0 ? (
                    <div className="flex flex-col items-center justify-center p-8 bg-emerald-50 border border-emerald-100 rounded-2xl text-center">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-3">
                        <svg className="w-8 h-8 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      </div>
                      <span className="text-lg font-bold text-emerald-900">All Clear</span>
                      <span className="text-sm text-emerald-600">Operations running smoothly</span>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {selectedStation.alerts.map((alert, index) => (
                        <div key={index} className="relative bg-white p-5 rounded-2xl shadow-sm border-l-4 border-red-500 ring-1 ring-slate-100">
                          <div className="flex justify-between items-start mb-2">
                            <span className="bg-red-100 text-red-700 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide">
                              {alert.type}
                            </span>
                            {alert.priority === "High" && (
                              <span className="flex items-center gap-1 text-[10px] font-bold text-red-600 uppercase">
                                <span className="relative flex h-2 w-2">
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                                </span>
                                Critical
                              </span>
                            )}
                          </div>
                          <p className="text-slate-700 font-medium leading-relaxed">
                            {alert.message}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              
              {/* Footer */}
              <div className="p-6 bg-slate-50 border-t border-slate-100">
                 <button className="w-full py-3 bg-white border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-800 hover:text-white transition-colors shadow-sm text-sm">
                    View Full Schedule
                 </button>
              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
}