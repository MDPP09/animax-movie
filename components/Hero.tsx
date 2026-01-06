// components/Hero.tsx
import { Play, Info } from "lucide-react";

export default function Hero() {
  return (
    <div className="relative h-[85vh] w-full">
      {/* Background Image (Ganti src dengan URL gambar anime high-res) */}
      <div className="absolute inset-0">
        <img 
          src="https://images4.alphacoders.com/132/1329069.jpeg" 
          alt="Hero Banner" 
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay (Penting untuk readability text) */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-black/40 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 w-full px-4 md:px-12 pb-20 z-10">
        <div className="max-w-2xl space-y-4">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg">
            JUJUTSU KAISEN
          </h1>
          <p className="text-gray-200 text-sm md:text-lg line-clamp-3 drop-shadow-md">
            Seorang anak laki-laki menelan jari terkutuk untuk menyelamatkan teman-temannya, 
            namun kini dia berbagi tubuh dengan Raja Kutukan yang legendaris, Ryomen Sukuna.
          </p>
          
          <div className="flex gap-4 pt-4">
            <button className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-bold transition">
              <Play fill="currentColor" size={20} /> Play
            </button>
            <button className="flex items-center gap-2 bg-gray-600/80 hover:bg-gray-500/80 backdrop-blur text-white px-8 py-3 rounded-lg font-bold transition">
              <Info size={20} /> More Info
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}