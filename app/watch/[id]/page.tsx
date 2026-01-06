// app/watch/[id]/page.tsx
"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Play, Clock, Calendar, Share2, Flag, ChevronDown } from "lucide-react";

// --- 1. DUMMY DATA EPISODE ---
// Dalam aplikasi nyata, data ini diambil dari API berdasarkan params.id
const animeDetails = {
  id: 1,
  title: "One Piece",
  description: "Monkey D. Luffy menolak membiarkan siapa pun atau apa pun menghalangi jalannya untuk menjadi Raja Bajak Laut. Ia akan memetakan jalur melalui perairan berbahaya Grand Line dan seterusnya.",
  rating: "4.9",
  year: "1999",
  genre: ["Action", "Adventure", "Fantasy"],
};

const episodes = [
  { id: 1089, number: 1089, title: "Memasuki Babak Baru! Jalan Luffy dan Sabo!", duration: "24m", image: "https://img1.ak.crunchyroll.com/i/spire4/8056a8fb442f4e0c427db9da078b668d1704620042_main.jpg" },
  { id: 1090, number: 1090, title: "Pulau Baru! Pulau Masa Depan Egghead", duration: "24m", image: "https://img1.ak.crunchyroll.com/i/spire2/0979401509311316041705663673_main.jpg" },
  { id: 1091, number: 1091, title: "Penuh dengan Masa Depan! Petualangan di Pulau Sains!", duration: "24m", image: "https://img1.ak.crunchyroll.com/i/spire3/d912411984638361021706268480_main.jpg" },
  { id: 1092, number: 1092, title: "Bonney Meratap! Kegelapan di Pulau Masa Depan", duration: "24m", image: "https://img1.ak.crunchyroll.com/i/spire4/c42732924107107106874480_main.jpg" },
  { id: 1093, number: 1093, title: "Sang Pemenang Mengambil Segalanya! Law vs Blackbeard!", duration: "24m", image: "https://img1.ak.crunchyroll.com/i/spire1/107113107113107113107113_main.jpg" }, // Dummy img url
  { id: 1094, number: 1094, title: "Misteri Semakin Dalam! Labophase Egghead", duration: "24m", image: "https://img1.ak.crunchyroll.com/i/spire2/208220822082_main.jpg" },
  // Tambahkan lebih banyak episode untuk tes scroll
];

export default function WatchPage({ params }: { params: { id: string } }) {
  // State untuk menyimpan episode yang sedang diputar (Default: Episode pertama di list)
  const [currentEpisode, setCurrentEpisode] = useState(episodes[0]);

  return (
    <div className="min-h-screen bg-[#141414] text-white">
      <Navbar />
      
      {/* Container Utama (Padding top untuk navbar) */}
      <div className="pt-20 pb-10 max-w-[1600px] mx-auto px-4 md:px-6">
        
        {/* GRID LAYOUT: Kiri (Video) - Kanan (List Episode) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* === KOLOM KIRI: VIDEO PLAYER & INFO === */}
          <div className="lg:col-span-2">
            
            {/* 1. PLAYER AREA */}
            <div className="relative aspect-video w-full bg-black rounded-xl overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.5)] border border-gray-800">
              {/* Ini hanyalah IFRAME MOCKUP. Ganti src dengan link embed asli */}
              <iframe 
                className="w-full h-full"
                src={`https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=1`} // Rickroll sebagai placeholder :D
                title="Video Player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>

            {/* 2. VIDEO INFO */}
            <div className="mt-6 space-y-4">
              <h1 className="text-2xl md:text-3xl font-bold leading-tight">
                Episode {currentEpisode.number}: {currentEpisode.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                <span className="flex items-center gap-1"><Play className="w-4 h-4" /> {animeDetails.title}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {animeDetails.year}</span>
                <span>•</span>
                <span className="text-green-400 font-bold">{animeDetails.rating} Rating</span>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 py-2">
                 <button className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-full transition text-sm font-medium">
                    <Share2 className="w-4 h-4" /> Share
                 </button>
                 <button className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-full transition text-sm font-medium">
                    <Flag className="w-4 h-4" /> Report
                 </button>
              </div>

              {/* Description Box */}
              <div className="bg-[#1f1f1f] p-4 rounded-lg mt-4">
                 <h3 className="text-lg font-semibold mb-2 text-gray-200">Synopsis</h3>
                 <p className="text-gray-400 text-sm leading-relaxed">
                    {animeDetails.description}
                 </p>
                 <div className="mt-3 flex gap-2">
                    {animeDetails.genre.map(g => (
                        <span key={g} className="px-2 py-1 bg-purple-900/50 text-purple-300 text-xs rounded border border-purple-700/50">
                            {g}
                        </span>
                    ))}
                 </div>
              </div>
            </div>
          </div>

          {/* === KOLOM KANAN: EPISODE LIST (SIDEBAR) === */}
          <div className="lg:col-span-1">
            <div className="bg-[#1f1f1f] rounded-xl overflow-hidden border border-gray-800 h-full max-h-[calc(100vh-120px)] flex flex-col">
                
                {/* Header Playlist */}
                <div className="p-4 border-b border-gray-700 bg-[#252525] flex justify-between items-center">
                    <h3 className="font-bold text-lg">Episodes</h3>
                    <span className="text-xs text-gray-400">{episodes.length} Episodes</span>
                </div>

                {/* Scrollable List */}
                <div className="overflow-y-auto flex-1 p-2 space-y-2 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent">
                    {episodes.map((ep) => (
                        <div 
                            key={ep.id}
                            onClick={() => setCurrentEpisode(ep)}
                            className={`flex gap-3 p-2 rounded-lg cursor-pointer transition-all duration-200 group ${
                                currentEpisode.id === ep.id 
                                ? "bg-gray-700 border border-purple-500/50" 
                                : "hover:bg-gray-800 border border-transparent"
                            }`}
                        >
                            {/* Thumbnail Image */}
                            <div className="relative w-32 aspect-video flex-shrink-0 rounded overflow-hidden bg-gray-900">
                                <img src={ep.image} alt={ep.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition" />
                                {/* Play Overlay if Active */}
                                {currentEpisode.id === ep.id && (
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                        <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse p-1.5"></div>
                                        <span className="ml-2 text-[10px] font-bold text-purple-400">PLAYING</span>
                                    </div>
                                )}
                                <span className="absolute bottom-1 right-1 bg-black/80 px-1 text-[10px] rounded text-gray-300">
                                    {ep.duration}
                                </span>
                            </div>

                            {/* Text Info */}
                            <div className="flex flex-col justify-center min-w-0">
                                <span className={`text-xs font-bold mb-0.5 ${currentEpisode.id === ep.id ? "text-purple-400" : "text-gray-500"}`}>
                                    Episode {ep.number}
                                </span>
                                <h4 className={`text-sm font-medium leading-snug line-clamp-2 ${currentEpisode.id === ep.id ? "text-white" : "text-gray-300 group-hover:text-white"}`}>
                                    {ep.title}
                                </h4>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}