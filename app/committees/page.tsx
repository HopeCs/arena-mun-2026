"use client";
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Committees() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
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
    { ad: "UN Women", tamAd: "United Nations Entity for Gender Equality", tag: "General Assembly", resim: "/resim/unwomen.jpeg" },
    { ad: "U.S. Senate", tamAd: "United States Senate", tag: "Specialized", resim: "/resim/ussenate.jpeg" },
    { ad: "US Criminal Court", tamAd: "United States Federal Criminal Court", tag: "Legal", resim: "/resim/uscriminal.jpeg" },
    { ad: "HCC", tamAd: "Historical Crisis Committee", tag: "Historical Crisis", resim: "/resim/hcc.jpeg" },
    { ad: "DPO", tamAd: "Department of Peace Operations", tag: "Peacekeeping", resim: "/resim/dpo.jpeg" },
    { ad: "F-JCC", tamAd: "Fantastic Joint Crisis Committee", tag: "Advanced Crisis", resim: "/resim/f-jcc.jpeg" },
    { ad: "N.A.B", tamAd: "National Assembly of Bulgaria", tag: "Regional Body", resim: "/resim/nab.jpeg" }
  ];

  return (
    <main className="min-h-screen bg-[#0a111a] text-white selection:bg-blue-600 font-sans overflow-x-hidden">
      
      {/* 1. ARKA PLAN VİDEO */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <video autoPlay muted loop playsInline className="w-full h-full object-cover opacity-20">
          <source src="/video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-[#0a111a]/50 to-[#0a111a]" />
      </div>

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-[100] px-6 py-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center relative">
          <Link href="/" className="relative flex items-center gap-4 group z-[110]">
            <Image src="/logo.jpeg" alt="Logo" width={48} height={48} className="rounded-xl border border-white/10 shadow-2xl" />
            <span className="text-2xl font-black tracking-tighter uppercase leading-none">ARENA <span className="text-blue-500">MUN</span></span>
          </Link>

          <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-1 bg-white/[0.03] backdrop-blur-2xl border border-white/10 p-1.5 rounded-2xl shadow-2xl z-[110]">
            {['Home', 'Our Teams', 'Committees'].map((item) => {
              const path = item === 'Home' ? '/' : item === 'Our Teams' ? '/ourteams' : '/committees';
              const isActive = pathname === path;
              return (
                <Link key={item} href={path} className={`px-6 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] transition-all ${isActive ? 'text-blue-500 bg-white/5 rounded-xl' : 'text-white/40 hover:text-white'}`}>{item}</Link>
              );
            })}
          </div>

          <div className="flex items-center gap-4 z-[110]">
            <Link href="/apply" className="hidden md:flex bg-white px-8 py-3 rounded-xl hover:scale-105 transition-all text-black font-black tracking-widest text-[10px] uppercase">Apply Now</Link>
            <button onClick={() => setIsMenuOpen(true)} className="md:hidden flex flex-col items-center justify-center gap-1.5 bg-blue-600 p-3 rounded-xl">
              <div className="w-6 h-[2px] bg-white" />
              <div className="w-6 h-[2px] bg-white" />
            </button>
          </div>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <section className="relative z-10 h-screen flex flex-col items-center justify-center text-center px-6">
        <div className="relative">
          <span className="text-blue-500 font-bold text-[10px] uppercase tracking-[1em] mb-4 block animate-pulse">Arenamun'26</span>
          <h1 className="text-7xl md:text-[11rem] font-black tracking-tighter uppercase leading-[0.75] mb-12 drop-shadow-[0_0_80px_rgba(59,130,246,0.3)]">
            THE <br />
            <span className="text-transparent" style={{ WebkitTextStroke: '2px #3b82f6' }}>COMMMıTTEES</span>
          </h1>
        </div>

        {sure && (
          <div className="flex items-center gap-6 md:gap-16 bg-black/20 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/5 scale-90 md:scale-100 shadow-2xl">
            {[{v:sure.gun,l:"DAYS"},{v:sure.saat,l:"HOURS"},{v:sure.dakika,l:"MINS"},{v:sure.saniye,l:"SECS"}].map((item, i, arr) => (
              <div key={i} className="flex items-center gap-6 md:gap-16">
                <div className="flex flex-col">
                  <span className="text-5xl md:text-7xl font-black tracking-tighter leading-none">{item.v.toString().padStart(2, '0')}</span>
                  <span className="text-[10px] text-blue-500 font-black tracking-[0.3em] uppercase mt-3">{item.l}</span>
                </div>
                {i !== arr.length - 1 && <span className="text-3xl font-thin text-white/10 self-start mt-2">:</span>}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 3. COMMITTEES GRID */}
      <section className="relative z-20 py-40 bg-[#0a111a]">
        {/* Arka Plan Deseni */}
        <div className="absolute inset-0 z-0 opacity-[0.05] pointer-events-none overflow-hidden">
          <Image src="/resim.png" alt="pattern" fill className="object-cover scale-150 rotate-12" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-32">
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-8 rounded-full shadow-[0_0_20px_#3b82f6]" />
            <h3 className="text-blue-500 font-bold text-[10px] uppercase tracking-[0.8em] mb-4">Academic Excellence</h3>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none">Committees & <br/><span className="text-white/20">Agendas</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
            {komiteler.map((komite, i) => (
              <CommitteeCard key={i} komite={komite} isFull={i === komiteler.length - 1 && komiteler.length % 2 !== 0} />
            ))}
          </div>
        </div>
      </section>

       {/* 5. FOOTER */}
      <footer className="relative z-20 pt-32 pb-12 border-t border-white/5 bg-black/80 backdrop-blur-2xl overflow-hidden">
  {/* Arka plan süslemesi - Hafif bir mavi parıltı */}
  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-blue-600/10 blur-[120px] pointer-events-none" />

  <div className="max-w-7xl mx-auto px-6 relative z-10">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 items-start mb-24">
      
      {/* SOL: LOGO VE MOTTO */}
      <div className="flex flex-col items-center md:items-start">
        <Link href="/" className="flex items-center gap-4 group mb-6">
          <Image src="/logo.jpeg" alt="Arena MUN Logo" width={50} height={50} className="rounded-xl grayscale group-hover:grayscale-0 transition-all duration-500 shadow-2xl" />
          <span className="text-xl font-black tracking-tighter uppercase">ARENA <span className="text-blue-500">MUN</span></span>
        </Link>
        <p className="text-white/40 text-[11px] leading-relaxed tracking-widest uppercase font-medium max-w-[250px] text-center md:text-left">
          Redefining diplomacy through the eyes of the future leaders. Join the arena.
        </p>
      </div>

      {/* ORTA: SOSYAL MEDYA (İSTEDİĞİN KISIM) */}
      <div className="flex flex-col items-center">
        <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500 mb-8">Follow The ArenaMun'26</h4>
        <div className="flex items-center gap-4">
          {[
            { name: 'Instagram', icon: 'M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01', path: 'https://www.instagram.com/arenamun26?igsh=eXljZzB3MWxzZDhh', viewBox: '0 0 24 24' },
            { name: 'TikTok', icon: 'M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5', path: 'https://www.tiktok.com/@arenamun26?_r=1&_t=ZS-95Xa01w4YLM', viewBox: '0 0 24 24' },
            { name: 'Mail', icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', path: 'mailto:arenamun26@gmail.com', viewBox: '0 0 24 24' }
          ].map((social) => (
            <a 
              key={social.name} 
              href={social.path} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-14 h-14 flex items-center justify-center rounded-2xl bg-white/[0.03] border border-white/10 text-white/50 hover:text-blue-500 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all duration-300 group shadow-xl"
            >
              <svg 
                className="w-6 h-6 transition-transform group-hover:scale-110" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                viewBox={social.viewBox}
              >
                {social.name === 'Instagram' && <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>}
                <path d={social.icon}></path>
              </svg>
            </a>
          ))}
        </div>
      </div>

      {/* SAĞ: HIZLI LİNKLER */}
      <div className="flex flex-col items-center md:items-end">
        <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 mb-8">Navigation</h4>
        <div className="flex flex-wrap justify-center md:justify-end gap-x-8 gap-y-4 max-w-[300px]">
          {['Home', 'Our Teams', 'Committees', 'Apply'].map((item) => (
            <Link 
              key={item} 
              href={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '')}`}
              className="text-[10px] font-bold uppercase tracking-widest text-white/40 hover:text-blue-500 transition-colors"
            >
              {item}
            </Link>
          ))}
        </div>
      </div>
    </div>

    {/* ALT ÇİZGİ VE COPYRIGHT */}
    <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
      <p className="text-[9px] tracking-[0.6em] text-white/10 uppercase font-black text-center md:text-left">
        © 2026 ARENA MUN • ALL RIGHTS RESERVED
      </p>
      <div className="flex items-center gap-2 opacity-20 hover:opacity-100 transition-opacity cursor-default">
        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
        <span className="text-[9px] font-black tracking-[0.3em] uppercase">Status: System Operational</span>
      </div>
    </div>
  </div>
</footer>

      {/* 6. MOBİL MENÜ */}
      {/* 6. MOBİL ÖZEL MENÜ */}
<div className={`fixed inset-0 z-[200] bg-blue-600 transition-transform duration-[400ms] ease-in-out md:hidden ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
  {/* Watermark Logo */}
  <div className="absolute inset-0 flex items-center justify-center opacity-[0.07] pointer-events-none">
    <Image src="/logo.jpeg" alt="Watermark" width={600} height={600} className="object-contain grayscale brightness-200" />
  </div>

  {/* Kapatma Butonu */}
  <button onClick={() => setIsMenuOpen(false)} className="absolute top-10 right-8 w-14 h-14 flex items-center justify-center bg-white/10 rounded-full text-white text-2xl z-[210] active:scale-90 transition-transform">✕</button>

  <div className="relative z-[205] h-full flex flex-col justify-center px-12 gap-6">
    {['Home', 'Our Teams', 'Committees'].map((item, index) => {
      const path = item === 'Home' ? '/' : item === 'Our Teams' ? '/ourteams' : '/committees';
      const isActive = pathname === path;
      
      return (
        <Link 
          key={item} 
          href={path} 
          onClick={() => setIsMenuOpen(false)} 
          className={`relative text-5xl font-black uppercase tracking-tighter transition-all duration-500 transform flex items-center gap-4
            ${isMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'} 
            ${isActive ? 'text-white' : 'text-white/50 hover:text-white'}`}
          style={{ transitionDelay: `${index * 50 + 150}ms` }}
        >
          {item}
          {/* Active Noktası */}
          {isActive && <div className="w-3 h-3 bg-white rounded-full animate-pulse shadow-[0_0_15px_rgba(255,255,255,0.8)]" />}
        </Link>
      );
    })}

    {/* APPLY NOW BUTONU (Farklı Renk ve Stil) */}
    <Link 
      href="/apply" 
      onClick={() => setIsMenuOpen(false)} 
      className={`mt-10 w-fit px-10 py-5 bg-white text-blue-600 font-black rounded-2xl uppercase tracking-[0.2em] text-sm shadow-2xl transition-all duration-500 transform
        ${isMenuOpen ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}
      style={{ transitionDelay: '350ms' }}
    >
      Apply Now
    </Link>
  </div>
</div>
    </main>
  );
}

function CommitteeCard({ komite, isFull }: { komite: any, isFull?: boolean }) {
  const slug = komite.ad.toLowerCase().trim().replace(/\s+/g, '-');

  return (
    <Link 
      href={`/committees/${slug}`}
      className={`group relative h-[500px] md:h-[600px] rounded-[4rem] overflow-hidden border border-white/5 hover:border-blue-500/30 transition-all duration-700 shadow-2xl bg-white/[0.01] backdrop-blur-xl ${isFull ? 'md:col-span-2' : ''}`}
    >
      <div className="absolute inset-0 z-0">
        <Image src={komite.resim} alt={komite.ad} fill className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 opacity-20 group-hover:opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a111a] via-[#0a111a]/40 to-transparent" />
      </div>
      
      <div className="relative z-10 h-full p-12 flex flex-col justify-end">
        <div className="translate-y-8 group-hover:translate-y-0 transition-transform duration-700">
          <span className="inline-block px-4 py-1.5 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[9px] font-black uppercase tracking-[0.4em] rounded-full mb-6">
            {komite.tag}
          </span>
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none mb-4 group-hover:text-blue-500 transition-colors">
            {komite.ad}
          </h2>
          <h3 className="text-xs font-bold text-white/40 uppercase tracking-[0.2em] mb-8 max-w-md">
            {komite.tamAd}
          </h3>
          <div className="flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100">
            <span className="text-[10px] font-black uppercase tracking-widest">View Committee Details</span>
            <div className="w-12 h-[1px] bg-blue-500" />
          </div>
        </div>
      </div>
    </Link>
  );
}