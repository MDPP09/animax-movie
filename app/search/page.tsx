// app/search/page.tsx
import Navbar from "@/components/Navbar";
import { allAnime } from "@/lib/data"; // Import data dummy
import Link from "next/link";
import { SearchX } from "lucide-react";

export default function SearchPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const query = typeof searchParams.q === "string" ? searchParams.q : "";
  
  // Logic Filtering (Case insensitive)
  const results = allAnime.filter((anime) =>
    anime.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-[#0f0f0f] pt-24 pb-10 px-4 md:px-12">
      <Navbar />
      
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl text-white mb-6">
            Search Results for: <span className="text-purple-400 font-bold">"{query}"</span>
        </h1>

        {results.length > 0 ? (
          // Grid Layout untuk hasil search
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {results.map((anime) => (
              <div key={anime.id} className="group cursor-pointer relative">
                <div className="aspect-[2/3] overflow-hidden rounded-lg border border-gray-800">
                  <img
                    src={anime.image}
                    alt={anime.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2">
                    <span className="text-white font-bold text-center text-sm">{anime.title}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          // Tampilan jika tidak ada hasil
          <div className="flex flex-col items-center justify-center h-[50vh] text-gray-400">
            <SearchX className="w-16 h-16 mb-4 opacity-50" />
            <p className="text-xl">No matches found for "{query}"</p>
            <p className="text-sm mt-2">Try a different keyword.</p>
          </div>
        )}
      </div>
    </main>
  );
}