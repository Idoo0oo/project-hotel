"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { dictionaries } from "../locales/dictionaries";
import AuthModal from "./AuthModal";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [user, setUser] = useState<{name: string, email: string} | null>(null);
  
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  
  const langKey = searchParams.get("lang") === "id" ? "id" : "en";
  const dict = dictionaries[langKey].nav;

  useEffect(() => {
    // Populate Initial User State
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const switchLang = (newLang: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("lang", newLang);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <>
      <AuthModal 
        isOpen={authModalOpen} 
        onClose={() => setAuthModalOpen(false)} 
        onSuccess={(userData) => setUser(userData)} 
      />

      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 pt-4 pb-4 px-6 md:px-12 flex justify-between items-center text-pearl ${isScrolled || mobileMenuOpen ? 'bg-obsidian/95 backdrop-blur-xl border-b border-zinc-800/80' : 'bg-transparent'}`}>
        
        {/* Brand Logo */}
        <div className="z-50 cursor-pointer flex items-center">
          <img 
            src="/jhl-logo-white.png" 
            alt="JHL Solitaire" 
            className="h-8 md:h-12 w-auto object-contain" 
          />
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex gap-12 text-[10px] uppercase tracking-[0.3em] font-sans text-zinc-400">
          <a href="#philosophy" className="hover:text-champagne transition-colors duration-300">{dict.philosophy}</a>
          <a href="#rooms" className="hover:text-champagne transition-colors duration-300">{dict.rooms}</a>
          <a href="#amenities" className="hover:text-champagne transition-colors duration-300">{dict.amenities}</a>
          <a href="#location" className="hover:text-champagne transition-colors duration-300">{dict.location}</a>
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-8 text-[10px] uppercase tracking-[0.2em] font-sans">
          
          {user ? (
            <div className="flex gap-4 border-r border-zinc-800 pr-8">
              <span className="text-zinc-400">GUEST: <span className="text-pearl">{user.name.split(" ")[0]}</span></span>
              <button onClick={handleLogout} className="text-zinc-600 hover:text-champagne transition-colors">EXIT</button>
            </div>
          ) : (
            <button onClick={() => setAuthModalOpen(true)} className="text-zinc-400 hover:text-pearl border-r border-zinc-800 pr-8 transition-colors">
              SIGN IN
            </button>
          )}

          <div className="flex gap-3 text-zinc-500 font-semibold">
             <button onClick={() => switchLang("en")} className={`${langKey === "en" ? "text-pearl border-b border-champagne pb-1" : "hover:text-pearl"} transition-colors`}>EN</button>
             <span>/</span>
             <button onClick={() => switchLang("id")} className={`${langKey === "id" ? "text-pearl border-b border-champagne pb-1" : "hover:text-pearl"} transition-colors`}>ID</button>
          </div>
          
          <a href="#rooms" className="group flex items-center bg-pearl text-obsidian px-6 py-3 hover:bg-champagne transition-colors duration-500">
            <span className="font-semibold">{dict.reserve}</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button 
          className="md:hidden z-50 p-2 text-pearl focus:outline-none transition-transform"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
              <path strokeLinecap="square" strokeLinejoin="miter" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
              <path strokeLinecap="square" strokeLinejoin="miter" d="M4 6h16M4 12h16M4 18h10" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile Full Screen Menu */}
      <div className={`fixed inset-0 overflow-y-auto bg-obsidian z-40 transition-transform duration-700 ease-in-out flex flex-col justify-center items-center ${mobileMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="flex flex-col items-center gap-10 text-xl font-serif text-zinc-400 uppercase tracking-widest mt-12 w-full px-6">
          <a href="#philosophy" onClick={() => setMobileMenuOpen(false)} className="hover:text-champagne text-pearl">{dict.philosophy}</a>
          <a href="#rooms" onClick={() => setMobileMenuOpen(false)} className="hover:text-champagne text-pearl">{dict.rooms}</a>
          <a href="#amenities" onClick={() => setMobileMenuOpen(false)} className="hover:text-champagne text-pearl">{dict.amenities}</a>
          <a href="#location" onClick={() => setMobileMenuOpen(false)} className="hover:text-champagne text-pearl">{dict.location}</a>
          
          <div className="w-12 h-px bg-zinc-800 my-4"></div>
          
          {/* Mobile Language Switcher */}
          <div className="flex gap-6 text-sm font-sans tracking-widest mb-4">
             <button onClick={() => switchLang("en")} className={`${langKey === "en" ? "text-champagne border-b border-champagne" : ""} pb-1`}>EN</button>
             <button onClick={() => switchLang("id")} className={`${langKey === "id" ? "text-champagne border-b border-champagne" : ""} pb-1`}>ID</button>
          </div>

          <div className="w-12 h-px bg-zinc-800 my-4"></div>

          {user ? (
            <div className="flex flex-col gap-6 items-center w-full">
              <span className="text-zinc-400 text-sm">GUEST: <span className="text-pearl">{user.name}</span></span>
              <button 
                onClick={() => { handleLogout(); setMobileMenuOpen(false); }} 
                className="text-zinc-600 hover:text-red-500 transition-colors text-sm"
              >
                EXIT SANCTUARY
              </button>
            </div>
          ) : (
            <button 
              onClick={() => { setAuthModalOpen(true); setMobileMenuOpen(false); }} 
              className="text-zinc-400 hover:text-pearl transition-colors text-sm tracking-widest uppercase"
            >
              SIGN IN
            </button>
          )}
          
          <a href="#rooms" onClick={() => setMobileMenuOpen(false)} className="mt-6 bg-champagne text-obsidian px-12 py-4 font-sans text-xs font-bold w-full text-center hover:bg-pearl transition-colors">
            {dict.reserve}
          </a>
        </div>
      </div>
    </>
  );
}
