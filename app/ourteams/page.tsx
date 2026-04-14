"use client";
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function OurTeams() {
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

  const executiveTeam = [
    { 
      id: "SG", 
      ad: "Asude Kaciroglu", 
      unvan: "Secretary-General", 
      desc: "Visionary leader of Arena MUN '26, steering the academic and diplomatic excellence with a commitment to global progress.", 
      foto: "/resim/asude.jpeg",
      insta: "https://instagram.com/asudekaciroglu" 
    },
    { 
      id: "DG", 
      ad: "Kuzey Ertem", 
      unvan: "Director-General", 
      desc: "Operational mastermind ensuring every gear of the organization works in perfect harmony for an unforgettable experience.", 
      foto: "/resim/kuzey.jpeg",
      insta: "https://instagram.com/kuzey_ertm" 
    }
  ];

  const departmentalHeads = [
    { id: "01", ad: "Bilge Başardı", unvan: "Head of PR", foto: "/resim/bilge.jpeg", insta: "#" },
    { id: "02", ad: "Alperen Çifci", unvan: "Head of Media", foto: "/resim/apo.jpeg", insta: "#" },
    { id: "03", ad: "A. Zülal Berkcan - Z. Kabka", unvan: "Co-Head of Press", foto: "/resim/press.jpeg", insta: "#" },
    { id: "04", ad: "Fatih Altay", unvan: "Head of Finance", foto: "/resim/fatih.jpeg", insta: "#" },
    { id: "05", ad: "Egemen Tekin", unvan: "Head of Logistics", foto: "/resim/egemen.jpeg", insta: "#" },
    { id: "06", ad: "Furkan Ezen", unvan: "Head of Security", foto: "/resim/furkan.jpeg", insta: "#" },
    { id: "07", ad: "İdil Türk", unvan: "Head of Admin", foto: "/resim/idil.jpeg", insta: "#" }
  ];

  return (
    <main className="min-h-screen bg-[#0a111a] text-white selection:bg-blue-600 font-sans overflow-x-hidden">
      
      {/* Background Video Layer - Ana sayfa ile aynı */}
      <div className="fixed inset-0 z-0">
        <video autoPlay muted loop playsInline className="w-full h-full object-cover opacity-20">
          <source src="/video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a111a]/95 via-transparent to-[#0a111a]" />
      </div>

      {/* Navbar - Ana sayfa ile birebir aynı */}
      <nav className="fixed top-0 left-0 w-full z-[100] px-6 py-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center relative">
          <Link href="/" className="relative flex items-center gap-4 group z-20">
            <div className="absolute -inset-2 bg-blue-600/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative">
              <Image src="/logo.jpeg" alt="Logo" width={48} height={48} className="rounded-xl border border-white/10 group-hover:rotate-[15deg] transition-all duration-500 shadow-2xl" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 border-2 border-[#0a111a] rounded-full animate-pulse" />
            </div>
            <span className="text-2xl font-black tracking-tighter uppercase leading-none bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-blue-400">
              ARENA <span className="text-blue-500">MUN</span>
            </span>
          </Link>

          <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-1 bg-white/[0.03] backdrop-blur-2xl border border-white/10 p-1.5 rounded-2xl shadow-2xl">
            {['Home', 'Our Teams', 'Committees'].map((item) => (
              <Link key={item} href={item === 'Home' ? '/' : item === 'Our Teams' ? '/ourteams' : '/committees'} className="relative px-6 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] text-white/40 hover:text-white transition-all duration-300 group/item">
                <span className="relative z-10">{item}</span>
                <div className={`absolute bottom-1 left-1/2 -translate-x-1/2 h-[2px] bg-blue-500 transition-all duration-300 ${item === 'Our Teams' ? 'w-1/2 shadow-[0_0_10px_#3b82f6]' : 'w-0 group-hover/item:w-1/2'}`} />
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-6 z-20">
            <Link href="/apply" className="hidden md:flex relative group items-center justify-center overflow-hidden bg-white px-8 py-3 rounded-xl transition-all duration-300">
              <div className="absolute inset-0 bg-blue-600 translate-y-[101%] group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative z-10 text-black group-hover:text-white font-black tracking-widest text-[10px] uppercase">Apply Now</span>
            </Link>
            <button onClick={() => setIsMenuOpen(true)} className="md:hidden w-12 h-12 flex flex-col items-center justify-center gap-1.5 bg-white/5 border border-white/10 rounded-xl">
              <div className="w-6 h-[2px] bg-blue-500 rounded-full" />
              <div className="w-4 h-[2px] bg-white rounded-full" />
              <div className="w-6 h-[2px] bg-blue-500 rounded-full" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Countdown - Ana sayfa ile aynı devasa stil */}
      <section className="relative z-10 pt-48 pb-10 flex flex-col items-center">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-2">MEET THE <span className="text-blue-500">OUR TEAMS</span></h1>
        </div>
        
        <div className={`flex items-center justify-center transition-all duration-1000 ${sure ? 'opacity-60 scale-75' : 'opacity-0'}`}>
          {sure && (
            <div className="flex items-start gap-3 md:gap-10">
              {[{ v: sure.gun, l: "Days" }, { v: sure.saat, l: "Hours" }, { v: sure.dakika, l: "Mins" }, { v: sure.saniye, l: "Secs" }].map((item, i, arr) => (
                <div key={i} className="flex items-start gap-3 md:gap-10">
                  <div className="flex flex-col items-center">
                    <span className="text-5xl md:text-[7rem] font-black tracking-tighter leading-none text-white">{item.v.toString().padStart(2, '0')}</span>
                    <span className="text-[8px] md:text-xs font-bold text-white/30 tracking-[0.4em] uppercase mt-2">{item.l}</span>
                  </div>
                  {i !== arr.length - 1 && <span className="text-3xl md:text-[5rem] font-light text-blue-500/30 leading-none">:</span>}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* EXECUTIVE TEAM - Devasa Prestij Kartları */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 gap-12">
          {executiveTeam.map((exec, i) => (
            <div key={i} className="group relative bg-[#0d1520]/40 border border-white/10 rounded-[4rem] overflow-hidden backdrop-blur-3xl hover:border-blue-500/50 transition-all duration-700">
              <div className="flex flex-col lg:flex-row items-stretch min-h-[500px]">
                {/* Fotoğraf Alanı - Kartın Yarısı */}
                <div className="relative lg:w-2/5 min-h-[400px]">
                  <Image src={exec.foto} alt={exec.ad} fill className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" />
                  <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#0a111a] via-transparent to-transparent opacity-80" />
                </div>
                
                {/* İçerik Alanı */}
                <div className="flex-1 p-12 lg:p-20 flex flex-col justify-center">
                  <span className="text-blue-500 font-black text-xs tracking-[0.5em] uppercase mb-6 block">{exec.unvan}</span>
                  <h2 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-8">{exec.ad}</h2>
                  <div className="relative">
                    <span className="absolute -top-10 -left-6 text-9xl font-serif text-blue-500/5 pointer-events-none">“</span>
                    <p className="text-white/50 text-lg lg:text-xl italic leading-relaxed relative z-10 pl-4 border-l-2 border-blue-500/30">
                      {exec.desc}
                    </p>
                  </div>
                  <Link href={exec.insta} target="_blank" className="mt-12 flex items-center gap-4 text-white/40 group-hover:text-white transition-all">
                    <div className="w-12 h-[1px] bg-white/20 group-hover:w-20 group-hover:bg-blue-500 transition-all" />
                    <span className="text-[10px] font-bold tracking-[0.3em] uppercase">INSTAGRAM PROFILE</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DEPARTMENT HEADS - Kompakt Grid */}
      <section className="relative z-10 py-32 px-6">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase">DEPARTMENT <span className="text-blue-500">HEADS</span></h2>
          <div className="h-1 w-20 bg-blue-500/30 mx-auto mt-4 rounded-full" />
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {departmentalHeads.map((head, i) => (
            <div key={i} className="group relative flex flex-col items-center p-8 bg-white/[0.02] border border-white/5 rounded-[2.5rem] hover:bg-white/[0.05] transition-all">
              <div className="relative w-full aspect-square mb-6 rounded-3xl overflow-hidden shadow-2xl">
                <Image src={head.foto} alt={head.ad} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
              </div>
              <h3 className="text-lg font-black uppercase tracking-tight text-center">{head.ad}</h3>
              <p className="text-blue-400 font-bold tracking-[0.2em] text-[9px] uppercase mt-2">{head.unvan}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 border-t border-white/5 text-center bg-black/40">
        <p className="text-[10px] tracking-[0.5em] text-white/20 uppercase">Arena MUN 2026 | Architects of Global Dialogue</p>
      </footer>

      {/* Mobile Menu - Ana sayfa ile aynı logic */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[200] bg-[#0a111a] flex flex-col items-center justify-center p-10">
          <button onClick={() => setIsMenuOpen(false)} className="absolute top-10 right-10 text-blue-500 font-black tracking-widest text-xs">CLOSE</button>
          <div className="flex flex-col gap-8 text-center">
            {['Home', 'Our Teams', 'Committees'].map((item) => (
              <Link key={item} href={item === 'Home' ? '/' : item === 'Our Teams' ? '/ourteams' : '/committees'} onClick={() => setIsMenuOpen(false)} className="text-4xl font-black uppercase tracking-tighter hover:text-blue-500 transition-colors">{item}</Link>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}