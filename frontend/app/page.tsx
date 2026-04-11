import Image from "next/image";
import { dictionaries } from "../locales/dictionaries";
import StackedSlider from "../components/StackedSlider";

type Hotel = {
  id: string;
  name: string;
  description: string;
  address: string;
  city: string;
  phone: string;
  email: string;
};

type Room = {
  id: string;
  hotel_id: string;
  name: string;
  description: string;
  capacity: number;
  base_price: number;
  quantity: number;
};

// Fetchers
async function getHotelProfile(): Promise<Hotel | null> {
  try {
    const res = await fetch('http://localhost:8080/api/hotel', { cache: 'no-store' });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data;
  } catch (error) {
    return null;
  }
}

async function getRooms(): Promise<Room[]> {
  try {
    const res = await fetch('http://localhost:8080/api/rooms', { cache: 'no-store' });
    if (!res.ok) return [];
    const json = await res.json();
    return json.data || [];
  } catch (error) {
    return [];
  }
}

// Icon Components
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm3.98-10.822a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
);
const XIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
);
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
);
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
);


type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function Home({ searchParams }: Props) {
  const resolvedParams = await searchParams;
  const langKey = resolvedParams?.lang === "id" ? "id" : "en";
  const dict = dictionaries[langKey];

  const hotel = await getHotelProfile();
  const rooms = await getRooms();

  return (
    <main className="flex-1 bg-obsidian">
      {/* 1. HERO SECTION */}
      <section className="relative h-[100dvh] flex flex-col justify-end p-6 md:p-12 z-10 w-full pt-40 overflow-hidden">
        <div className="absolute top-0 right-0 w-full lg:w-[80%] h-full z-[-1] opacity-60">
          <img 
            src="/facade.png" 
            alt="JHL Solitaire Facade" 
            className="w-full h-full object-cover filter brightness-50 contrast-125 object-center"
          />
          {/* Edge gradient fading into obsidian */}
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/50 to-transparent lg:block hidden"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent"></div>
        </div>
        
        {/* Asymmetric Typography block */}
        <div className="flex flex-col xl:flex-row items-end justify-between w-full mt-auto mb-8 gap-8 relative z-20">
          <div className="max-w-5xl">
            <h1 className="text-massive font-serif uppercase leading-[0.85] text-pearl tracking-tighter">
              {dict.hero.beyond}<br />
              <span className="text-zinc-600 block pl-0 xl:pl-4">{dict.hero.luxury}</span>
            </h1>
          </div>
          <div className="max-w-xs xl:text-right pb-4 mr-0 xl:mr-12">
            <p className="text-xs tracking-[0.3em] uppercase text-champagne mb-6 xl:border-r-2 xl:border-champagne xl:pr-4">
              {hotel ? hotel.city : "Jakarta, Indonesia"}
            </p>
            <p className="text-zinc-400 leading-relaxed font-sans text-sm xl:pr-4">
              {dict.dbOverrides.hotelDesc || (hotel ? hotel.description : dict.hero.subtitle)}
            </p>
          </div>
        </div>
      </section>

      {/* 2. THE PHILOSOPHY / STORY SECTION */}
      <section id="philosophy" className="py-32 px-6 md:px-12 bg-obsidian border-t border-zinc-900 flex justify-center">
        <div className="max-w-4xl text-center flex flex-col items-center">
          <div className="w-px h-24 bg-champagne mb-12 opacity-50"></div>
          <span className="text-[10px] uppercase tracking-[0.4em] text-champagne mb-8 font-semibold">{dict.philosophy.tag}</span>
          <h2 className="font-serif text-3xl md:text-5xl leading-tight text-pearl mb-10">
            {dict.philosophy.title}
          </h2>
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed max-w-2xl font-light">
            {dict.philosophy.desc}
          </p>
          <div className="w-px h-24 bg-zinc-800 mt-16"></div>
        </div>
      </section>

      {/* 3. AMENITIES GRID SECTION */}
      <section id="amenities" className="py-24 px-6 md:px-12 bg-obsidian-light border-y border-zinc-900">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <h2 className="font-serif text-5xl md:text-6xl uppercase text-pearl">
              {dict.amenities.title1} <br /><span className="text-zinc-600 pl-4 md:pl-16">{dict.amenities.title2}</span>
            </h2>
            <p className="max-w-sm text-sm text-zinc-400">{dict.amenities.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-zinc-800">
            {dict.amenities.items.map((item, idx) => (
              <div key={idx} className="bg-obsidian-light p-12 group hover:bg-[#111] transition-colors">
                <span className="text-champagne font-serif text-3xl mb-6 block">0{idx + 1}</span>
                <h3 className="font-serif text-2xl text-pearl mb-4">{item.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3.5 AUTHENTIC HIGHLIGHTS SLIDER */}
      <section className="py-12 md:py-24 bg-obsidian border-b border-zinc-900 overflow-hidden relative z-20">
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian-light/50 to-obsidian pointer-events-none"></div>
        <div className="relative z-10 px-6 md:px-12">
          <StackedSlider slides={dict.highlights.items} />
        </div>
      </section>

      {/* 4. Z-PATTERN ALTERNATING ROOM CARDS & MOBILE FIX */}
      <section id="rooms" className="py-32 px-6 md:px-12 bg-obsidian relative z-20 overflow-hidden">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-32 flex justify-between items-end border-b border-zinc-900 pb-12">
            <h2 className="font-serif text-5xl md:text-7xl uppercase text-pearl">
              {dict.rooms.title1} <span className="text-zinc-700 italic">{dict.rooms.title2}</span>
            </h2>
            <span className="hidden md:block text-xs uppercase tracking-[0.2em] text-champagne mb-4">{dict.rooms.tag}</span>
          </div>

          <div className="flex flex-col gap-32 xl:gap-48">
            {rooms.length > 0 ? rooms.map((room: Room, idx: number) => {
              // Image logic fallback mapping
              let imgPath = '/deluxe.png';
              const nameLower = room.name.toLowerCase();
              if (nameLower.includes('suite') || nameLower.includes('penthouse')) imgPath = '/suite.png';
              else if (nameLower.includes('family') || nameLower.includes('villa')) imgPath = '/family.png';

              const isReverse = idx % 2 !== 0;

              return (
                <div key={room.id} className={`group flex flex-col ${isReverse ? 'xl:flex-row-reverse' : 'xl:flex-row'} items-center gap-12 xl:gap-24`}>
                  
                  {/* Image Container (Absolute Full Coverage to fix Mobile Grey Bars) */}
                  <div className={`w-full xl:w-7/12 h-[55vh] xl:h-[70vh] relative overflow-hidden border border-zinc-800`}>
                      <div className="absolute inset-0 bg-obsidian/30 group-hover:bg-transparent transition-colors duration-700 z-20 mix-blend-multiply pointer-events-none"></div>
                      <img
                        src={imgPath}
                        alt={room.name}
                        className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-[1.5s] ease-out filter grayscale-[30%] group-hover:grayscale-0"
                      />
                  </div>
                  
                  {/* Clean Text Detail Container Outside the Image */}
                  <div className="w-full xl:w-5/12 flex flex-col justify-center">
                      <h3 className="font-serif text-3xl md:text-4xl uppercase mb-6 text-pearl leading-tight">{room.name}</h3>
                      <p className="text-sm text-zinc-400 mb-12 leading-relaxed">{dict.dbOverrides.rooms[room.id] || room.description}</p>
                      
                      <div className="flex flex-col md:flex-row justify-between md:items-end border-t border-zinc-800 pt-8 gap-8 md:gap-0">
                        <div className="flex flex-col">
                          <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-2">{dict.rooms.start}</span>
                          <span className="font-serif text-champagne text-3xl tracking-wide">
                            IDR {room.base_price.toLocaleString('id-ID')} 
                            <span className="text-zinc-600 text-[10px] uppercase font-sans tracking-widest ml-3">{dict.rooms.night}</span>
                          </span>
                        </div>
                        <button className="uppercase text-[10px] tracking-widest font-semibold text-obsidian bg-pearl hover:bg-champagne px-10 py-4 transition-colors w-full md:w-auto text-center">
                          {dict.rooms.book}
                        </button>
                      </div>
                  </div>
                  
                </div>
              );
            }) : (
              <div className="py-20 text-center font-serif text-2xl text-zinc-600 border border-dashed border-zinc-800">
                {dict.rooms.empty}
              </div>
            )}
          </div>
        </div>
      </section>
      
      {/* -------------------- LOCATION -------------------- */}
      <section id="location" className="bg-obsidian py-24 md:py-32 px-6 md:px-12 relative z-10 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto flex flex-col xl:flex-row gap-16 md:gap-24 items-center">
          
          {/* Details */}
          <div className="w-full xl:w-5/12 flex flex-col">
             <div className="flex items-center gap-4 mb-4">
               <div className="w-12 h-px bg-champagne"></div>
               <span className="text-[10px] font-sans tracking-[0.2em] uppercase text-champagne">{dict.location.tag}</span>
             </div>
             <h2 className="font-serif text-3xl md:text-5xl text-pearl mb-8 leading-tight tracking-wide uppercase">
               {dict.location.title}
             </h2>
             <p className="text-zinc-400 leading-relaxed font-sans text-sm mb-12">
               {dict.location.desc}
             </p>
             
             <div className="flex flex-col gap-6 text-sm text-pearl font-sans tracking-widest uppercase">
               <div className="flex flex-col gap-1 border-l border-zinc-800 pl-6 hover:border-champagne transition-colors">
                 <span className="text-zinc-600 text-[10px]">Address</span>
                 <span className="leading-relaxed">Jl. Gading Serpong Boulevard<br/>Curug Sangereng, Kelapa Dua<br/>Tangerang, Banten 15810</span>
               </div>
               <div className="flex flex-col gap-1 border-l border-zinc-800 pl-6 hover:border-champagne transition-colors">
                 <span className="text-zinc-600 text-[10px]">Coordinates</span>
                 <span>6°14'36.5"S 106°37'36.1"E</span>
               </div>
             </div>
             
             <a href="https://maps.app.goo.gl/6sE6HidszDb7YDRd9" target="_blank" rel="noreferrer" className="mt-12 w-fit border border-zinc-800 px-8 py-4 text-xs font-sans tracking-[0.2em] uppercase text-pearl hover:bg-pearl hover:text-obsidian transition-colors">
               Get Directions
             </a>
          </div>

          {/* Map Visual with Elite Dark/Grayscale Filtering */}
          <div className="w-full xl:w-7/12 aspect-square md:aspect-[16/9] bg-[#050505] relative border border-zinc-900 group overflow-hidden">
            <div className="absolute inset-0 bg-obsidian/20 group-hover:bg-transparent transition-colors z-10 pointer-events-none"></div>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.062918301155!2d106.62053669999999!3d-6.2554416999999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69fc7a72f513bf%3A0x3c4348d03219e0dd!2sJHL%20Solitaire%20Gading%20Serpong!5e0!3m2!1sid!2sid!4v1775921146086!5m2!1sid!2sid" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: "grayscale(100%) invert(100%) contrast(85%) opacity(80%)", mixBlendMode: "screen" }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 z-0"
              title="JHL Solitaire Map"
            ></iframe>
          </div>
        </div>
      </section>

      {/* 5. PROFESSIONAL ROBUST FOOTER */}
      <footer className="bg-[#050505] border-t border-zinc-900 pt-32 pb-12 px-6 md:px-12 z-20 relative">
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-32">
          
          {/* Col 1: Brand Info */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="/jhl-logo-gold.png" 
                alt="JHL Solitaire" 
                className="h-10 md:h-14 w-auto object-contain" 
              />
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed mb-8 max-w-xs">
              {dict.footer.desc}
            </p>
            <div className="flex flex-col gap-4 font-sans text-xs text-zinc-400 tracking-wider mb-8">
              <a href="tel:+622139503000" className="flex items-center gap-3 hover:text-champagne transition-colors w-fit">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="square" strokeLinejoin="miter" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.273-3.973-6.869-6.87l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                +62 2139 5030 00
              </a>
              <a href="mailto:info.sgs@jhlcollections.com" className="flex items-center gap-3 hover:text-champagne transition-colors w-fit">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="square" strokeLinejoin="miter" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                info.sgs@jhlcollections.com
              </a>
            </div>
            <div className="flex gap-6">
              <a href="#" className="text-zinc-500 hover:text-champagne transition-colors"><InstagramIcon /></a>
              <a href="#" className="text-zinc-500 hover:text-champagne transition-colors"><XIcon /></a>
              <a href="#" className="text-zinc-500 hover:text-champagne transition-colors"><LinkedInIcon /></a>
              <a href="#" className="text-zinc-500 hover:text-champagne transition-colors"><FacebookIcon /></a>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-semibold text-zinc-400 mb-8 border-b border-zinc-800 pb-4 inline-block">{dict.footer.exp}</h4>
            <ul className="flex flex-col gap-4 text-sm text-zinc-500">
              {dict.footer.expItems.map((item, idx) => (
                <li key={idx}><a href="#" className="hover:text-pearl transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          {/* Col 3: Legal & Support */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-semibold text-zinc-400 mb-8 border-b border-zinc-800 pb-4 inline-block">{dict.footer.sup}</h4>
            <ul className="flex flex-col gap-4 text-sm text-zinc-500">
              {dict.footer.supItems.map((item, idx) => (
                <li key={idx}><a href="#" className="hover:text-pearl transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-semibold text-zinc-400 mb-8 border-b border-zinc-800 pb-4 inline-block">{dict.footer.news}</h4>
            <p className="text-zinc-500 text-sm leading-relaxed mb-6">
              {dict.footer.newsDesc}
            </p>
            <form className="flex border border-zinc-800 focus-within:border-champagne transition-colors p-1 bg-obsidian">
              <input 
                type="email" 
                placeholder={dict.footer.placeholder}
                className="bg-transparent w-full px-4 text-xs tracking-widest text-pearl outline-none placeholder:text-zinc-700"
              />
              <button type="submit" className="bg-zinc-900 text-pearl text-[10px] uppercase tracking-widest px-6 py-3 hover:bg-champagne hover:text-obsidian transition-colors font-semibold">
                {dict.footer.submit}
              </button>
            </form>
          </div>

        </div>

        {/* Footer Bottom (REWORKED Layout) */}
        <div className="max-w-screen-2xl mx-auto border-t border-zinc-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-[10px] tracking-[0.2em] text-zinc-600 uppercase text-center md:text-left">
            {dict.footer.rights}
          </div>
          <div className="text-[10px] tracking-[0.2em] font-semibold text-zinc-500 uppercase text-center md:text-right">
            {hotel ? hotel.address : "SCBD, JAKARTA, INDONESIA"}
          </div>
        </div>
      </footer>
    </main>
  );
}
