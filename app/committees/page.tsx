"use client";
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Committees() {
  const [sure, setSure] = useState<{gun:number, saat:number, dakika:number, saniye:number} | null>(null);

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

  const komiteler = [
    { 
      ad: "UNSC", 
      tamAd: "United Nations Security Council", 
      desc: "Addressing the most critical threats to international peace and security with decisive action.", 
      tag: "Crisis" 
    },
    { 
      ad: "DISEC", 
      tamAd: "Disarmament and International Security", 
      desc: "Global challenges require global solutions. Discussing the future of international security.", 
      tag: "General Assembly" 
    },
    { 
      ad: "ECOSOC", 
      tamAd: "Economic and Social Council", 
      desc: "Building a sustainable future through economic cooperation and social innovation.", 
      tag: "Regional Body" 
    },
    { 
      ad: "HCC", 
      tamAd: "Historical Crisis Committee", 
      desc: "Rewrite the history books. Navigate through the chaos of the past to redefine the future.", 
      tag: "Historical" 
    }
  ];

  return (
    <main className="min-h-screen bg-[#0a111a] text-white selection:bg-blue-600 font-sans overflow-x-hidden">
      
      {/* Background Layer */}
      <div className="fixed inset-0 z-0">
        <video autoPlay muted loop playsInline className="w-full h-full object-cover opacity-10">
          <source src="/video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a111a] via-transparent to-[#0a111a]" />
      </div>

      {/* Navbar (Our Teams Tarzı - Sağda Buton) */}
      <nav className="fixed top-0 left-0 w-full z-[100] px-6 py-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center relative">
          <Link href="/" className="relative flex items-center gap-4 group">
            <Image src="/logo.jpeg" alt="Logo" width={48} height={48} className="rounded-xl border border-white/10 group-hover:rotate-[15deg] transition-all duration-500 shadow-2xl" />
            <span className="text-2xl font-black tracking-tighter uppercase leading-none">ARENA <span className="text-blue-500">MUN</span></span>
          </Link>
          
          <Link href="/" className="text-[10px] font-black tracking-[0.3em] text-white/40 border border-white/10 px-8 py-3 rounded-xl bg-white/5 hover:bg-white hover:text-black transition-all uppercase">
            Back to Home
          </Link>
        </div>
      </nav>

      {/* LARGE COUNTDOWN */}
      <section className="relative z-10 pt-44 pb-20 flex flex-col items-center">
        <div className="text-center mb-8">
          <span className="text-blue-500 text-[10px] font-black tracking-[1em] uppercase block mb-4 animate-pulse italic text-center">Registration Closes In</span>
        </div>

        {sure && (
          <div className="flex gap-4 md:gap-12 items-center justify-center">
            {[
              { v: sure.gun, l: "DAYS" },
              { v: sure.saat, l: "HOURS" },
              { v: sure.dakika, l: "MINS" },
              { v: sure.saniye, l: "SECS" }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="relative">
                  <span className="text-6xl md:text-8xl font-black tracking-tighter tabular-nums drop-shadow-[0_0_20px_rgba(59,130,246,0.2)]">
                    {item.v.toString().padStart(2, '0')}
                  </span>
                  {i !== 3 && <span className="absolute -right-2 md:-right-6 top-0 text-3xl md:text-5xl text-white/5 font-black">:</span>}
                </div>
                <span className="text-[8px] md:text-[9px] font-black text-blue-500/40 tracking-[0.4em] uppercase mt-2">{item.l}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* COMMITTEES GRID */}
      <section className="relative z-10 py-10 px-6 max-w-7xl mx-auto">
        <div className="mb-24 text-center">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase mb-4">THE <span className="text-blue-500 font-outline-2">COMMITTEES</span></h1>
          <div className="h-px w-24 bg-blue-500 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {komiteler.map((komite, i) => (
            <div key={i} className="group relative bg-[#0d1621] border border-white/5 p-12 rounded-[3rem] hover:border-blue-500/30 transition-all duration-1000 cursor-pointer overflow-hidden flex flex-col justify-between min-h-[400px]">
              
              {/* Subtle Glow */}
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-600/5 rounded-full blur-[80px] group-hover:bg-blue-500/10 transition-all duration-1000" />

              <div>
                <div className="flex justify-between items-start mb-10">
                  <div className="flex flex-col">
                    <span className="text-blue-500 font-mono text-[10px] tracking-[0.5em] mb-3 uppercase">[{komite.tag}]</span>
                    <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter group-hover:text-blue-500 transition-colors duration-500 leading-none">
                      {komite.ad}
                    </h2>
                  </div>
                </div>
                
                <h3 className="text-lg font-bold mb-6 text-white/60 tracking-tight">{komite.tamAd}</h3>
                <p className="text-white/30 text-base md:text-lg leading-relaxed group-hover:text-white/70 transition-all duration-700 italic">
                  "{komite.desc}"
                </p>
              </div>

              {/* Bottom Decorative Element */}
              <div className="mt-12 flex items-center justify-between">
                 <div className="h-[1px] w-12 bg-white/10 group-hover:w-full group-hover:bg-blue-500/50 transition-all duration-1000" />
                 <span className="text-[10px] font-black tracking-[0.4em] uppercase text-white/10 group-hover:text-blue-500 ml-4 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all">Explore Committee ↗</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-20 border-t border-white/5 text-center mt-20 opacity-30">
        <p className="text-[8px] tracking-[1.2em] text-white uppercase italic">
          Arena MUN 2026 • Architects of Global Dialogue
        </p>
      </footer>
    </main>
  );
}