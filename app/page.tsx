// app/page.tsx
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AnimeRail from "@/components/AnimeRail";

// Dummy Data untuk visualisasi
const trendingAnime = [
  { title: "One Piece", image: "https://m.media-amazon.com/images/M/MV5BODcwNWE3OTMtMDc3MS00NDFjLWE1OTAtNDU3NjgxODMxY2UyXkEyXkFqcGdeQXVyNTAyODkwOQ@@._V1_.jpg" },
  { title: "Demon Slayer", image: "https://m.media-amazon.com/images/M/MV5BZjZjNzI5MDctY2Y4YS00NmM4LTljMmItYzI1YmQ5ODIyM2Q3XkEyXkFqcGdeQXVyNTAyODkwOQ@@._V1_.jpg" },
  { title: "Attack on Titan", image: "https://m.media-amazon.com/images/M/MV5BNDFjYTIxMjctYTQ2ZC00OGQ4LWE3NzYtZWJkNjIyNDc1NjU1XkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_FMjpg_UX1000_.jpg" },
  { title: "Solo Leveling", image: "https://m.media-amazon.com/images/M/MV5BMmMzZjdkYjYtYmIxZi00ODkyLTkyNzAtODIxZTIwZTZkMzdkXkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_.jpg" },
  { title: "Spy x Family", image: "https://m.media-amazon.com/images/M/MV5BODQ3MzM0OTgtNGEwMC00Njg4LTk1ODctNDIxN2RiNDBlMWVjXkEyXkFqcGdeQXVyMTM1NjM2ODg1._V1_FMjpg_UX1000_.jpg" },
  { title: "Chainsaw Man", image: "https://m.media-amazon.com/images/M/MV5BZjY5ZjQyMjMtMmEwOC00Nzc2LTllYTItMDc2ZjE1ZDk3NzY0XkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_.jpg" },
];

const newRelease = [
  { title: "Kaiju No. 8", image: "https://m.media-amazon.com/images/M/MV5BMjYxMmQyODctMzNkMC00M2RiLWIxZTMtNjI2MC0zMDdiOGM5XkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_FMjpg_UX1000_.jpg" },
  { title: "Frieren", image: "https://m.media-amazon.com/images/M/MV5BMmMyY2JiZGEtM2IwYi00NzBiLTk1NzUtMGMzMjFmNTM2ZDAzXkEyXkFqcGdeQXVyNTgyNTA4MjM@._V1_FMjpg_UX1000_.jpg" },
  { title: "Blue Lock", image: "https://m.media-amazon.com/images/M/MV5BNWRjMzI5NjYtOWU4My00Yjk4LWE0YzQtZDMxN2MzY2QzMzQ2XkEyXkFqcGdeQXVyMzgxODM4NjM@._V1_.jpg" },
  { title: "Vinland Saga", image: "https://m.media-amazon.com/images/M/MV5BMTQ2NTQ2Mjg2NF5BMl5BanBnXkFtZTgwODUyMjE3NjM@._V1_.jpg" },
  { title: "Hell's Paradise", image: "https://m.media-amazon.com/images/M/MV5BYzZkOGY1NDctMTFmMy00M2E4LWJkODMtMTM5YWVkZGNkM2IyXkEyXkFqcGdeQXVyMzgxODM4NjM@._V1_FMjpg_UX1000_.jpg" },
];

export default function Home() {
  return (
    <main className="min-h-screen pb-20">
      <Navbar />
      <Hero />
      
      {/* Container utama digeser ke atas sedikit agar menyatu dengan Hero */}
      <div className="relative z-20 -mt-20 md:-mt-32 space-y-8">
        <AnimeRail title="Trending Now" data={trendingAnime} />
        <AnimeRail title="New Episodes" data={newRelease} />
        <AnimeRail title="Your Watchlist" data={trendingAnime.reverse()} />
      </div>
    </main>
  );
}