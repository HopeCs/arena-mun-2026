"use client";
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation'; // Aktif sayfa takibi için

export default function Home() {
  const pathname = usePathname(); // Mevcut URL'i alıyoruz
  const [sure, setSure] = useState<{gun:number, saat:number, dakika:number, saniye:number} | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const hedefTarih = new Date("2026-05-16T09:00:00").getTime(); 
    const hesapla = () => {
      const simdi = new Date().getTime();
      const fark = hedefTarih - simdi;
      if (fark > 0) {
        setSure({
          gun: Math.floor(fark / (1000 * 60 * 60 * 24)),
          saat: Math.floor((fark % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          dakika: Math.floor((fark % (1000 * 60 * 60)) / (1000 * 60)),
          saniye: Math.floor((fark % (1000 * 60)) / 1000),
        });
      }
    };
    hesapla();
    const x = setInterval(hesapla, 1000);
    return () => clearInterval(x);
  }, []);

  return (
    <main className="min-h-screen bg-[#0a111a] text-white selection:bg-[#d4af37] selection:text-black font-sans overflow-x-hidden">
      
      {/* BACKGROUND - GPU OPTIMIZED */}
      <div className="fixed inset-0 z-0 transform-gpu">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          preload="none"
          className="w-full h-full object-cover opacity-20 will-change-transform"
        >
          <source src="/video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[#0a111a]/60" />
      </div>

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-[100] px-6 py-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center relative">
          <Link href="/" className="relative flex items-center gap-4 group z-20">
            <div className="relative transform-gpu">
              <Image 
                src="/logo.jpeg" 
                alt="Logo" 
                width={48} 
                height={48} 
                className="rounded-xl border border-white/10 transition-transform duration-500 group-hover:rotate-12" 
              />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 border-2 border-[#0a111a] rounded-full animate-pulse" />
            </div>
            <span className="text-2xl font-black tracking-tighter uppercase leading-none">
              ARENA <span className="text-blue-500">MUN</span>
            </span>
          </Link>

          {/* DESKTOP NAV LINKS - ACTIVE STATE ADDED */}
          <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-1 bg-white/5 backdrop-blur-md border border-white/10 p-1.5 rounded-2xl shadow-xl">
            {['Home', 'Our Teams', 'Committees'].map((item) => {
              const path = item === 'Our Teams' ? '/ourteams' : item === 'Committees' ? '/committees' : '/';
              const isActive = pathname === path;

              return (
                <Link 
                  key={item} 
                  href={path}
                  className={`relative px-6 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 group/item
                    ${isActive ? 'text-white' : 'text-white/40 hover:text-white'}`}
                >
                  <span className="relative z-10">{item}</span>
                  <div className={`absolute bottom-1 left-1/2 -translate-x-1/2 h-[2px] bg-blue-500 transition-all duration-300 shadow-[0_0_10px_#3b82f6]
                    ${isActive ? 'w-1/2' : 'w-0 group-hover/item:w-1/2'}`} 
                  />
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-6 z-20">
            <Link href="/apply" className="hidden md:flex bg-white px-8 py-3 rounded-xl hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-lg">
              <span className="text-black font-black tracking-widest text-[10px] uppercase group-hover:text-white">Apply Now</span>
            </Link>
            <button onClick={() => setIsMenuOpen(true)} className="md:hidden w-12 h-12 flex flex-col items-center justify-center gap-1.5 bg-white/5 border border-white/10 rounded-xl">
              <div className="w-6 h-[2px] bg-blue-500" /><div className="w-4 h-[2px] bg-white" /><div className="w-6 h-[2px] bg-blue-500" />
            </button>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-4 transform-gpu">
        <div className="mb-20 will-change-transform">
          <h1 className="text-6xl md:text-8xl font-black tracking-[-0.05em] leading-none mb-6 uppercase drop-shadow-2xl">
            ARENA <span className="text-blue-500">MUN</span>
          </h1>
          <p className="text-[10px] md:text-sm text-blue-400 font-black tracking-[0.6em] uppercase opacity-80">
            Arena Model United Nations '26
          </p>
        </div>
        
        <div className={`flex items-center justify-center transition-opacity duration-1000 ${sure ? 'opacity-100' : 'opacity-0'}`}>
          {sure && (
            <div className="flex items-start gap-4 md:gap-10">
              {[
                { v: sure.gun, l: "Days" },
                { v: sure.saat, l: "Hours" },
                { v: sure.dakika, l: "Minutes" },
                { v: sure.saniye, l: "Seconds" },
              ].map((item, i, arr) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="flex flex-col items-center">
                    <span className="text-5xl md:text-[9rem] font-black tracking-tighter leading-none text-white transform-gpu">{item.v.toString().padStart(2, '0')}</span>
                    <span className="text-[8px] md:text-xs font-bold text-white/30 tracking-[0.4em] uppercase mt-4">{item.l}</span>
                  </div>
                  {i !== arr.length - 1 && <span className="text-3xl md:text-[6rem] font-light text-blue-500/30 leading-none">:</span>}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECRETARIAT SECTION */}
      <section className="relative z-10 py-32 bg-[#0a111a]/90 backdrop-blur-sm">
        <div className="absolute inset-0 opacity-[0.08] pointer-events-none">
          <Image src="/resim.png" alt="" fill className="object-cover" quality={40} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">Letters From <span className="text-blue-500">Secretariat</span></h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 transform-gpu">
            {[
              { isim: "Asude Kaciroglu", unvan: "Secretary-General", foto: "/resim/asude.jpeg", msg: "Arena MUN'26, diplomasiyi kağıt üzerinden çıkarıp gerçek bir deneyime dönüştürmek için tasarlandı." },
              { isim: "Kuzey Ertem", unvan: "Director-General", foto: "/resim/kuzey.jpeg", msg: "Organizasyonun her aşamasında mükemmelliği hedefledik. Akademik kalitenin zirvesi sizi bekliyor." }
            ].map((kisi, i) => (
              <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-[2.5rem] flex flex-col md:flex-row items-center gap-6 hover:bg-white/[0.08] transition-all duration-300">
                <div className="relative w-40 h-40 shrink-0 transform-gpu">
                  <Image src={kisi.foto} alt={kisi.isim} fill className="object-cover rounded-3xl grayscale hover:grayscale-0 transition-all duration-500" quality={60} />
                </div>
                <div className="text-center md:text-left">
                  <span className="text-blue-400 font-bold text-[10px] uppercase tracking-widest">{kisi.unvan}</span>
                  <h4 className="text-2xl font-black mt-2 mb-4">{kisi.isim}</h4>
                  <p className="text-white/50 text-xs italic leading-relaxed">"{kisi.msg}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 py-10 border-t border-white/5 text-center bg-black/80">
        <p className="text-[9px] tracking-[0.5em] text-white/20 uppercase font-black">© 2026 ARENA MUN | Optimized Performance</p>
      </footer>

      {/* MOBILE MENU - ACTIVE STATE ADDED */}
      <div 
        className={`fixed inset-0 z-[200] bg-[#0a111a] transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1) will-change-transform
          ${isMenuOpen ? 'translate-x-0 opacity-100 pointer-events-auto' : 'translate-x-full opacity-0 pointer-events-none'}`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {['Home', 'Our Teams', 'Committees'].map((item, index) => {
            const path = item === 'Our Teams' ? '/ourteams' : item === 'Committees' ? '/committees' : '/';
            const isActive = pathname === path;

            return (
              <Link 
                key={item} 
                href={path} 
                onClick={() => setIsMenuOpen(false)}
                className={`text-4xl font-black uppercase tracking-tighter transition-colors duration-300
                  ${isActive ? 'text-blue-500' : 'hover:text-blue-500 text-white'}`}
              >
                {item}
              </Link>
            );
          })}
          <button onClick={() => setIsMenuOpen(false)} className="mt-10 text-blue-500 font-black tracking-widest text-xs uppercase">Close</button>
        </div>
      </div>
    </main>
  );
}