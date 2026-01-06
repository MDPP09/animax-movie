// components/Navbar.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  Search, 
  Menu, 
  Bell, 
  X, 
  Settings, 
  User, 
  HelpCircle, 
  LogOut 
} from "lucide-react";

export default function Navbar() {
  // --- STATE MANAGEMENT ---
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();

  // --- EFFECT: DETECT SCROLL ---
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // --- HANDLER: SEARCH ---
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Redirect ke halaman search dan tutup menu
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setShowMobileMenu(false);
    }
  };

  // --- DATA: NAVIGATION LINKS ---
  const mainNavLinks = [
    { name: "Home", href: "/" },
    { name: "TV Shows", href: "#" },
    { name: "Movies", href: "#" },
    { name: "New & Popular", href: "#" },
    { name: "My List", href: "/mylist" },
  ];

  // --- DATA: UTILITY/SETTINGS LINKS (Mobile Only) ---
  const utilityLinks = [
    { name: "Account", href: "/dashboard", icon: User }, // Mengarah ke Dashboard yang baru dibuat
    { name: "Settings", href: "/settings", icon: Settings },
    { name: "Help Center", href: "/help", icon: HelpCircle },
    { name: "Sign Out", href: "/logout", icon: LogOut },
  ];

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled || showMobileMenu 
          ? "bg-[#141414] shadow-md" 
          : "bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      <div className="px-4 md:px-12 py-4 flex items-center justify-between">
        
        {/* ================= LEFT SIDE: LOGO & DESKTOP MENU ================= */}
        <div className="flex items-center gap-8">
          {/* LOGO */}
          <Link href="/" className="text-2xl md:text-3xl font-bold text-[#E50914] z-50 cursor-pointer">
            ANIMAX
          </Link>

          {/* DESKTOP MENU (Hidden on Mobile) */}
          <ul className="hidden md:flex items-center gap-6">
            {mainNavLinks.map((link) => (
              <li key={link.name}>
                <Link 
                  href={link.href} 
                  className={`text-sm font-medium transition-colors duration-200 ${
                    link.name === "Home" 
                      ? "text-white font-bold" 
                      : "text-gray-300 hover:text-gray-400"
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* ================= RIGHT SIDE: ICONS & SEARCH ================= */}
        <div className="flex items-center gap-4 text-white z-50">
          
          {/* SEARCH BAR (Expandable) */}
          <div className={`flex items-center transition-all duration-300 ${isSearchOpen ? 'bg-black/80 border border-white/50 w-[180px] md:w-60 px-2 py-1 rounded' : 'w-6 bg-transparent border-transparent'}`}>
             <button onClick={() => setIsSearchOpen(!isSearchOpen)} className="focus:outline-none">
                <Search className="w-5 h-5 cursor-pointer hover:text-gray-300 transition" />
             </button>
             
             <form onSubmit={handleSearch} className={`flex-1 ml-2 ${!isSearchOpen && 'hidden'}`}>
                <input 
                  type="text" 
                  placeholder="Titles, genres..." 
                  className="bg-transparent text-white text-xs md:text-sm w-full focus:outline-none placeholder-gray-400"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  // Auto focus saat dibuka (opsional, kadang perlu useRef)
                />
             </form>
          </div>

          {/* NOTIFICATION (Desktop Only) */}
          <Bell className="w-5 h-5 cursor-pointer hover:opacity-80 transition hidden sm:block" />

          {/* USER PROFILE (Desktop Only - Click to Dashboard) */}
          <Link href="/dashboard" className="hidden sm:flex items-center gap-2 cursor-pointer group">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png" 
              alt="Profile" 
              className="w-8 h-8 rounded group-hover:opacity-80 transition" 
            />
          </Link>

          {/* HAMBURGER MENU BUTTON (Mobile Only) */}
          <button 
            className="md:hidden text-white focus:outline-none hover:opacity-80 transition"
            onClick={() => setShowMobileMenu(!showMobileMenu)}
          >
            {showMobileMenu ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* ================= MOBILE MENU OVERLAY (DRAWER) ================= */}
      <div 
        className={`md:hidden absolute top-[60px] left-0 w-full h-[calc(100vh-60px)] bg-[#141414] overflow-y-auto transition-all duration-300 ease-in-out ${
          showMobileMenu ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0"
        }`}
      >
        <div className="flex flex-col px-6 py-4 pb-20">
          
          {/* 1. Mobile User Profile Info */}
          <Link href="/dashboard" onClick={() => setShowMobileMenu(false)} className="flex items-center gap-3 mb-8 pb-4 border-b border-gray-800">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png" 
              alt="Profile" 
              className="w-10 h-10 rounded" 
            />
            <div>
              <p className="text-white font-bold">Animax User</p>
              <p className="text-xs text-gray-400">View Account</p>
            </div>
          </Link>

          {/* 2. Main Navigation Links */}
          <ul className="space-y-5 mb-8">
            {mainNavLinks.map((link) => (
              <li key={link.name}>
                <Link 
                  href={link.href} 
                  onClick={() => setShowMobileMenu(false)}
                  className={`text-lg block ${link.name === "Home" ? "font-bold text-white" : "font-medium text-gray-400 hover:text-white"}`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Divider */}
          <div className="h-[1px] bg-gray-800 w-full mb-6"></div>

          {/* 3. Utility & Settings Links */}
          <ul className="space-y-4">
            {utilityLinks.map((link) => (
              <li key={link.name}>
                <Link 
                  href={link.href} 
                  onClick={() => setShowMobileMenu(false)}
                  className="flex items-center gap-3 text-gray-300 hover:text-white transition group"
                >
                  <link.icon className="w-5 h-5 text-gray-500 group-hover:text-white transition" />
                  <span className="text-base font-medium">{link.name}</span>
                </Link>
              </li>
            ))}
          </ul>
          
          <div className="mt-10 text-center">
             <p className="text-xs text-gray-600">App Version 1.0.0</p>
          </div>

        </div>
      </div>
    </nav>
  );
}