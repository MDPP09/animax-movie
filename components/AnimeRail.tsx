// components/AnimeRail.tsx
"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link"; // <--- 1. IMPORT INI

// 2. TAMBAHKAN 'id' KE INTERFACE
interface AnimeProps {
  id: number | string; 
  title: string;
  image: string;
}

export default function AnimeRail({ title, data }: { title: string, data: AnimeProps[] }) {
  const rowRef = useRef<HTMLDivElement>(null);

  const handleClick = (direction: "left" | "right") => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === "left" 
        ? scrollLeft - clientWidth / 1.5 
        : scrollLeft + clientWidth / 1.5;
      rowRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <section className="py-6 px-4 md:px-12 space-y-4 group">
      <h2 className="text-xl md:text-2xl font-semibold text-white hover:text-purple-400 cursor-pointer transition">
        {title}
      </h2>
      
      <div className="relative group">
        
        {/* Tombol Kiri */}
        <div 
          onClick={() => handleClick("left")}
          className="absolute top-0 bottom-0 left-0 z-40 w-12 m-auto h-full bg-black/30 hover:bg-black/60 cursor-pointer transition-all opacity-0 group-hover:opacity-100 hidden md:flex items-center justify-center backdrop-blur-[2px]"
        >
          <ChevronLeft className="w-8 h-8 text-white" />
        </div>

        {/* Container Scroll */}
        <div 
          ref={rowRef}
          className="flex gap-4 overflow-x-scroll scrollbar-hide pb-4 scroll-smooth"
        >
          {data.map((anime) => (
            // 3. BUNGKUS DENGAN LINK DI SINI
            // Pindahkan class layout (w-..., aspect-...) ke Link agar susunan tidak berantakan
            <Link 
              key={anime.id} 
              href={`/watch/${anime.id}`}
              className="flex-none w-[140px] md:w-[220px] aspect-[2/3] relative group/item cursor-pointer"
            >
              <img 
                src={anime.image} 
                alt={anime.title} 
                className="w-full h-full object-cover rounded-md transition-transform duration-300 group-hover/item:scale-105 group-hover/item:brightness-110"
              />
              
              {/* Overlay saat Hover */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/item:opacity-100 transition-opacity flex items-center justify-center rounded-md">
                  <span className="font-bold text-center px-2 text-sm text-white">{anime.title}</span>
              </div>
              
              {/* Progress Bar (Hiasan) */}
              <div className="absolute bottom-2 left-2 right-2 h-1 bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full bg-purple-500 w-[40%]"></div>
              </div>
            </Link>
          ))}
        </div>

        {/* Tombol Kanan */}
        <div 
          onClick={() => handleClick("right")}
          className="absolute top-0 bottom-0 right-0 z-40 w-12 m-auto h-full bg-black/30 hover:bg-black/60 cursor-pointer transition-all opacity-0 group-hover:opacity-100 hidden md:flex items-center justify-center backdrop-blur-[2px]"
        >
          <ChevronRight className="w-8 h-8 text-white" />
        </div>

      </div>
    </section>
  );
}