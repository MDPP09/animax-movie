// app/dashboard/page.tsx
"use client";

import Navbar from "@/components/Navbar";
import { 
  User, 
  CreditCard, 
  History, 
  Heart, 
  Settings, 
  LogOut,
  ChevronRight,
  PlayCircle
} from "lucide-react";
import { useState } from "react";

// Dummy Data untuk Riwayat Tontonan
const watchHistory = [
  { id: 1, title: "Jujutsu Kaisen Season 2", episode: "Ep. 12", progress: 75, image: "https://images4.alphacoders.com/132/1329069.jpeg" },
  { id: 2, title: "One Piece", episode: "Ep. 1080", progress: 30, image: "https://m.media-amazon.com/images/M/MV5BODcwNWE3OTMtMDc3MS00NDFjLWE1OTAtNDU3NjgxODMxY2UyXkEyXkFqcGdeQXVyNTAyODkwOQ@@._V1_.jpg" },
  { id: 3, title: "Solo Leveling", episode: "Ep. 5", progress: 90, image: "https://m.media-amazon.com/images/M/MV5BMmMzZjdkYjYtYmIxZi00ODkyLTkyNzAtODIxZTIwZTZkMzdkXkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_.jpg" },
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-[#141414] text-gray-100">
      <Navbar />
      
      {/* Padding top untuk kompensasi Navbar Fixed */}
      <div className="pt-24 px-4 md:px-12 max-w-7xl mx-auto pb-20">
        
        <h1 className="text-3xl md:text-4xl font-bold mb-8 border-b border-gray-800 pb-4">Account</h1>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* === SIDEBAR (Navigasi Dashboard) === */}
          <div className="md:col-span-3 space-y-2">
            <SidebarItem 
              icon={User} label="Overview" 
              active={activeTab === "overview"} 
              onClick={() => setActiveTab("overview")} 
            />
            <SidebarItem 
              icon={Heart} label="My List" 
              active={activeTab === "mylist"} 
              onClick={() => setActiveTab("mylist")} 
            />
            <SidebarItem 
              icon={History} label="Watch History" 
              active={activeTab === "history"} 
              onClick={() => setActiveTab("history")} 
            />
            <SidebarItem 
              icon={CreditCard} label="Billing & Plan" 
              active={activeTab === "billing"} 
              onClick={() => setActiveTab("billing")} 
            />
            <SidebarItem 
              icon={Settings} label="Settings" 
              active={activeTab === "settings"} 
              onClick={() => setActiveTab("settings")} 
            />
            
            <div className="pt-4 border-t border-gray-800 mt-4">
              <button className="flex items-center gap-3 px-4 py-3 w-full text-left text-red-500 hover:bg-red-500/10 rounded-lg transition">
                <LogOut className="w-5 h-5" />
                <span className="font-medium">Sign Out</span>
              </button>
            </div>
          </div>

          {/* === MAIN CONTENT === */}
          <div className="md:col-span-9 space-y-8">
            
            {/* 1. MEMBERSHIP CARD */}
            {activeTab === "overview" && (
              <>
                <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 flex flex-col md:flex-row justify-between items-center gap-4">
                  <div className="flex items-center gap-4">
                    <div className="bg-gradient-to-br from-purple-600 to-blue-600 w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                      P
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">Premium Plan</h3>
                      <p className="text-sm text-gray-400">Next billing date: Feb 24, 2026</p>
                    </div>
                  </div>
                  <div className="flex gap-3 w-full md:w-auto">
                    <button className="flex-1 md:flex-none px-4 py-2 text-sm font-medium text-gray-300 hover:text-white border border-gray-600 rounded hover:border-gray-400 transition">
                      Manage Plan
                    </button>
                  </div>
                </div>

                {/* 2. PROFILE DETAILS */}
                <section>
                  <h2 className="text-xl font-semibold mb-4 text-gray-200">Profile Details</h2>
                  <div className="bg-black/30 border border-gray-800 rounded-xl p-6 space-y-4">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-b border-gray-800 pb-4">
                       <div className="flex items-center gap-4 w-full">
                          <img src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png" className="w-16 h-16 rounded-md" alt="Avatar" />
                          <div>
                             <p className="font-bold text-white">Member Animax</p>
                             <p className="text-sm text-gray-500">member@example.com</p>
                          </div>
                       </div>
                       <button className="text-blue-400 hover:underline text-sm whitespace-nowrap">Change email</button>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-gray-400">Password: ********</span>
                        <button className="text-blue-400 hover:underline text-sm">Change password</button>
                    </div>
                  </div>
                </section>

                {/* 3. CONTINUE WATCHING (Mini) */}
                <section>
                   <div className="flex justify-between items-end mb-4">
                      <h2 className="text-xl font-semibold text-gray-200">Continue Watching</h2>
                      <button 
                        onClick={() => setActiveTab("history")}
                        className="text-xs text-gray-400 hover:text-white flex items-center gap-1"
                      >
                        View All <ChevronRight className="w-3 h-3"/>
                      </button>
                   </div>
                   
                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {watchHistory.map((item) => (
                        <div key={item.id} className="flex gap-3 bg-gray-900 hover:bg-gray-800 p-2 rounded-lg cursor-pointer transition group">
                           <div className="relative w-24 h-16 flex-shrink-0">
                              <img src={item.image} className="w-full h-full object-cover rounded" />
                              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition">
                                <PlayCircle className="w-6 h-6 text-white" />
                              </div>
                           </div>
                           <div className="flex flex-col justify-center w-full">
                              <h4 className="font-bold text-sm text-gray-200 line-clamp-1">{item.title}</h4>
                              <p className="text-xs text-purple-400 mb-1">{item.episode}</p>
                              {/* Progress Bar */}
                              <div className="w-full bg-gray-700 h-1 rounded-full overflow-hidden">
                                <div className="bg-purple-600 h-full rounded-full" style={{ width: `${item.progress}%` }}></div>
                              </div>
                           </div>
                        </div>
                      ))}
                   </div>
                </section>
              </>
            )}

            {/* Jika Tab Lain Diklik (Placeholder) */}
            {activeTab !== "overview" && (
              <div className="h-64 flex flex-col items-center justify-center border border-dashed border-gray-700 rounded-xl text-gray-500">
                <Settings className="w-10 h-10 mb-2 opacity-50" />
                <p>Fitur {activeTab} akan segera hadir.</p>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

// Komponen Kecil untuk Item Sidebar
function SidebarItem({ icon: Icon, label, active, onClick }: { icon: any, label: string, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-3 w-full text-left rounded-lg transition-all duration-200 ${
        active 
          ? "bg-white text-black font-bold shadow-md" 
          : "text-gray-400 hover:bg-gray-800 hover:text-white"
      }`}
    >
      <Icon className={`w-5 h-5 ${active ? "text-black" : ""}`} />
      <span>{label}</span>
    </button>
  );
}