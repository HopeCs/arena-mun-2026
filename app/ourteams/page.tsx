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
      unvan: "Secretary-General", 
      ad: "Asude Kaciroglu", 
      desc: "Arena MUN'26, diplomasiyi kağıt üzerinden çıkarıp gerçek bir deneyime dönüştürmek için tasarlandı. Sizleri bu vizyonun bir parçası olmaya davet ediyorum.", 
      foto: "/resim/asude.jpeg"
    },
    { 
      unvan: "Director-General", 
      ad: "Kuzey Ertem", 
      desc: "Organizasyonun her aşamasında mükemmelliği hedefledik. Akademik kalitenin ve sosyal ağın zirve yapacağı bir konferans bizi bekliyor.", 
      foto: "/resim/kuzey.jpeg"
    }
  ];

  const departmentalHeads = [
    { id: "01", ad: "Bilge Başardı", unvan: "Head of PR", foto: "/resim/bilge.jpeg" },
    { id: "02", ad: "Alperen Çifci", unvan: "Head of Media", foto: "/resim/apo.jpeg" },
    { id: "03", ad: "A. Zülal Berkcan - Z. Kabka", unvan: "Co-Head of Press", foto: "/resim/press.jpeg" },
    { id: "04", ad: "Fatih Altay", unvan: "Head of Finance", foto: "/resim/fatih.jpeg" },
    { id: "05", ad: "Egemen Tekin", unvan: "Head of Logistics", foto: "/resim/egemen.jpeg" },
    { id: "06", ad: "Furkan Ezen", unvan: "Head of Security", foto: "/resim/furkan.jpeg" },
    { id: "07", ad: "İdil Türk", unvan: "Head of Admin", foto: "/resim/idil.jpeg" }
  ];

  return (
    <main className="min-h-screen bg-[#0a111a] text-white selection:bg-blue-600 font-sans overflow-x-hidden">
      
      {/* 1. KATMAN: Sabit Video ve Karartma (Home Sayfasıyla Aynı) */}
      <div className="fixed inset-0 z-0">
        <video autoPlay muted loop playsInline className="w-full h-full object-cover opacity-25">
          <source src="/video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-[#0a111a]/50 to-[#0a111a]" />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-[100] px-6 py-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center relative">
          <Link href="/" className="relative flex items-center gap-4 group z-20">
            <Image src="/logo.jpeg" alt="Logo" width={48} height={48} className="rounded-xl border border-white/10 shadow-2xl" />
            <span className="text-2xl font-black tracking-tighter uppercase leading-none">
              ARENA <span className="text-blue-500">MUN</span>
            </span>
          </Link>

          <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-1 bg-white/[0.03] backdrop-blur-2xl border border-white/10 p-1.5 rounded-2xl shadow-2xl">
            {['Home', 'Our Teams', 'Committees'].map((item) => (
              <Link key={item} href={item === 'Home' ? '/' : item === 'Our Teams' ? '/ourteams' : '/committees'} className="relative px-6 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] text-white/50 hover:text-white transition-all duration-300 group/item">
                <span className="relative z-10">{item}</span>
                <div className={`absolute bottom-1 left-1/2 -translate-x-1/2 h-[2px] bg-blue-500 transition-all duration-300 ${item === 'Our Teams' ? 'w-1/2 shadow-[0_0_10px_#3b82f6]' : 'w-0 group-hover/item:w-1/2'}`} />
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-6 z-20">
            <Link href="/apply" className="hidden md:flex relative group items-center justify-center overflow-hidden bg-white px-8 py-3 rounded-xl transition-all duration-300 shadow-2xl">
              <span className="relative z-10 text-black font-black tracking-widest text-[10px] uppercase">Apply Now</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO SECTION - MEET THE TEAM */}
      <section className="relative z-10 pt-48 pb-10 flex flex-col items-center min-h-screen justify-center text-center">
        <div className="mb-12">
          <h1 className="text-6xl md:text-[9rem] font-black tracking-tighter uppercase leading-[0.8] drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            MEET THE <br />
            <span className="text-blue-500">TEAM</span>
          </h1>
          <div className="w-24 h-1 bg-blue-500 mx-auto mt-8 rounded-full shadow-[0_0_20px_#3b82f6]" />
          <p className="mt-6 text-white/40 tracking-[0.6em] text-[10px] uppercase font-bold">The Architects of Arena MUN '26</p>
        </div>
        
        {/* SAYAÇ */}
        <div className={`transition-all duration-1000 ${sure ? 'opacity-100' : 'opacity-0'}`}>
          {sure && (
            <div className="flex items-center gap-6 md:gap-16">
              {[
                { v: sure.gun, l: "DAYS" },
                { v: sure.saat, l: "HOURS" },
                { v: sure.dakika, l: "MINS" },
                { v: sure.saniye, l: "SECS" }
              ].map((item, i, arr) => (
                <div key={i} className="flex items-center gap-6 md:gap-16">
                  <div className="flex flex-col items-center">
                    <span className="text-6xl md:text-[7rem] font-black tracking-tighter leading-none text-white drop-shadow-xl">{item.v.toString().padStart(2, '0')}</span>
                    <span className="text-[10px] font-bold text-blue-500 tracking-[0.3em] uppercase mt-4">{item.l}</span>
                  </div>
                  {i !== arr.length - 1 && <span className="text-3xl md:text-5xl font-light text-white/10">:</span>}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-24 px-8 py-3 border border-white/10 bg-white/5 backdrop-blur-md rounded-full shadow-2xl">
            <span className="text-[10px] font-bold tracking-[0.4em] text-blue-400 uppercase">Arena Model United Nations '26</span>
        </div>
      </section>

      {/* SECRETARIAT LETTERS SECTION */}
      <section className="relative z-10 py-32 bg-[#0a111a]/95 backdrop-blur-md">
        
        {/* Arka Plan Deseni */}
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none overflow-hidden">
            <Image src="/resim.png" alt="pattern" fill className="object-cover scale-110" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-24">
            <span className="text-[10px] font-black tracking-[0.5em] text-blue-500 uppercase">Executive Presence</span>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mt-4">Letters From <span className="text-blue-500">Secretariat</span></h2>
            <div className="w-20 h-1 bg-blue-500 mx-auto mt-8 rounded-full" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {executiveTeam.map((member, i) => (
              <div key={i} className="group relative bg-white/[0.02] border border-white/5 p-8 md:p-12 rounded-[3.5rem] backdrop-blur-3xl hover:bg-white/[0.04] hover:border-blue-500/20 transition-all duration-500 shadow-[0_30px_100px_rgba(0,0,0,0.3)]">
                <div className="flex flex-col md:flex-row items-center gap-10">
                  <div className="relative w-48 h-48 md:w-56 md:h-56 shrink-0 rounded-[2.5rem] overflow-hidden border-2 border-white/5 shadow-2xl">
                    <Image src={member.foto} alt={member.ad} fill className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                  </div>
                  <div className="text-center md:text-left">
                    <div className="bg-blue-600/10 border border-blue-500/20 w-fit px-4 py-1 rounded-full mx-auto md:mx-0 mb-6">
                       <span className="text-[9px] font-black tracking-[0.3em] text-blue-400 uppercase">{member.unvan}</span>
                    </div>
                    <h3 className="text-3xl md:text-4xl font-black uppercase mb-6 tracking-tight leading-none">{member.ad}</h3>
                    <p className="text-white/50 text-sm md:text-base leading-relaxed italic border-l-2 border-blue-600/30 pl-6">
                      "{member.desc}"
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MANAGEMENT GRID SECTION */}
      <section className="relative z-10 py-32 bg-[#0a111a]">
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">Management <span className="text-blue-500">Level</span></h2>
            <div className="h-1 w-24 bg-gradient-to-r from-blue-600 to-transparent mx-auto mt-6 rounded-full" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {departmentalHeads.map((head, i) => (
              <div key={i} className="group relative">
                <div className="absolute -inset-2 bg-blue-600/10 blur-2xl rounded-[3rem] opacity-0 group-hover:opacity-100 transition-all duration-700" />
                <div className="relative bg-white/[0.03] border border-white/10 p-6 rounded-[2.5rem] flex flex-col items-center text-center backdrop-blur-md hover:-translate-y-3 transition-all duration-500 shadow-2xl">
                  <div className="relative w-full aspect-square mb-6 rounded-[1.8rem] overflow-hidden shadow-inner">
                    <Image src={head.foto} alt={head.ad} fill className="object-cover grayscale group-hover:grayscale-0 scale-110 group-hover:scale-100 transition-all duration-700" />
                  </div>
                  <h4 className="text-lg font-black uppercase tracking-tight mb-3 leading-tight min-h-[3rem] flex items-center">{head.ad}</h4>
                  <div className="px-4 py-1.5 rounded-full bg-blue-500/5 border border-blue-500/10 shadow-lg transition-colors group-hover:bg-blue-500 group-hover:border-blue-500">
                    <span className="text-[8px] font-black tracking-widest text-blue-500 group-hover:text-white uppercase transition-colors">{head.unvan}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-20 border-t border-white/5 text-center bg-black/40">
        <div className="mb-10 opacity-20 hover:opacity-100 transition-opacity">
            <Image src="/logo.jpeg" alt="footer logo" width={40} height={40} className="mx-auto grayscale" />
        </div>
        <p className="text-[10px] tracking-[0.5em] text-white/20 uppercase font-black">
          Arena MUN 2026 • Redefining Diplomacy
        </p>
      </footer>
    </main>
  );
}