"use client";
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation'; // Bunu ekledik

export default function ApplyPage() {
  const pathname = usePathname(); 
  const [isMenuOpen, setIsMenuOpen] = useState(false); // State tanımlandı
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

  return (
    <main className="min-h-screen bg-[#0a111a] text-white selection:bg-blue-600 font-sans overflow-x-hidden">
      
      {/* ARKA PLAN VİDEO & DESEN */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <video autoPlay muted loop playsInline className="w-full h-full object-cover opacity-20">
          <source src="/video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-[#0a111a]/50 to-[#0a111a]" />
        <Image src="/image_c1094c.png" alt="pattern" fill className="object-cover opacity-[0.07] scale-125 rotate-12" />
      </div>

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-[100] px-6 py-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center relative">
          <Link href="/" className="relative flex items-center gap-4 group">
            <Image src="/logo.jpeg" alt="Logo" width={48} height={48} className="rounded-xl border border-white/10" />
            <span className="text-2xl font-black tracking-tighter uppercase leading-none">ARENA <span className="text-blue-500">MUN</span></span>
          </Link>
          
          <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-1 bg-white/[0.03] backdrop-blur-2xl border border-white/10 p-1.5 rounded-2xl shadow-2xl">
            {['Home', 'Our Teams', 'Committees'].map((item) => (
              <Link key={item} href={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '')}`} className="px-6 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] text-white/50 hover:text-white transition-all">{item}</Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Link href="/apply" className="hidden md:flex bg-blue-600 px-8 py-3 rounded-xl hover:scale-105 transition-all text-white font-black tracking-widest text-[10px] uppercase shadow-[0_0_30px_rgba(37,99,235,0.4)]">Apply Now</Link>
            {/* Hamburger Butonu - Mobil için */}
            <button onClick={() => setIsMenuOpen(true)} className="md:hidden flex flex-col items-center justify-center gap-1.5 bg-blue-600 p-3 rounded-xl">
              <div className="w-6 h-[2px] bg-white" />
              <div className="w-6 h-[2px] bg-white" />
            </button>
          </div>
        </div>
      </nav>

      {/* BAŞLIK KISMI */}
      <section className="relative z-10 pt-48 pb-20 px-6 text-center">
        <span className="text-blue-500 font-bold text-[10px] uppercase tracking-[1em] mb-4 block animate-pulse">Registration Center</span>
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase mb-6">JOIN THE <span className="text-transparent" style={{ WebkitTextStroke: '1px #3b82f6' }}>ARENA MUN'26</span></h1>
        <p className="max-w-2xl mx-auto text-white/40 text-sm md:text-base tracking-widest font-light uppercase italic">Select your application type below.</p>
      </section>

      {/* APPLY KARTLARI */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
  <div className="grid lg:grid-cols-3 gap-8">
    
    {/* EARLY APP (KAPALI / EXPIRED) */}
    <div className="relative bg-white/[0.02] border border-white/5 p-10 rounded-[3rem] flex flex-col items-center text-center opacity-40 grayscale transition-all duration-500">
      <div className="absolute top-8 right-8 bg-red-500/10 text-red-500 px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest border border-red-500/20">Expired</div>
      <h3 className="text-4xl font-black mb-4 uppercase tracking-tighter mt-12 text-white/40">Early <br/> <span className="text-white/10">Application</span></h3>
      <p className="text-white/20 text-xs leading-relaxed mb-10 font-medium text-center">Early registration period has ended. Please use individual or delegation forms.</p>
      <button disabled className="mt-auto w-full bg-white/5 text-white/10 py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] cursor-not-allowed">Closed</button>
    </div>

    {/* INDIVIDUAL APPLY (AÇIK) */}
    <div className="group relative bg-blue-600 p-1 rounded-[3rem] transition-all duration-500 hover:scale-[1.02]">
      <div className="bg-[#0a111a] rounded-[2.8rem] p-10 h-full flex flex-col items-center text-center">
        <div className="bg-blue-600 text-white text-[10px] font-black px-4 py-1.5 rounded-full mb-8 tracking-[0.3em] uppercase">Now Open</div>
        <h3 className="text-4xl font-black mb-4 uppercase tracking-tighter">Delegate <br/> <span className="text-blue-500">Application</span></h3>
        <p className="text-white/40 text-xs leading-relaxed mb-10 font-medium">Apply as a single delegate and represent your country in the arena.</p>
        <div className="w-full h-px bg-white/5 mb-10" />
        <ul className="text-[10px] space-y-4 mb-12 text-left w-full font-black tracking-widest text-white/60">
          <li className="flex items-center gap-3"><span className="text-blue-500">●</span> SINGLE REGISTRATION</li>
          <li className="flex items-center gap-3"><span className="text-blue-500">●</span> STANDARD COMMITTEE SELECTION</li>
        </ul>
        {/* BURAYA INDIVIDUAL FORM LİNKİNİ KOY AGA */}
        <Link href="https://forms.gle/ocyeoHhCwJJLWdsg8" className="mt-auto w-full bg-blue-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] hover:bg-white hover:text-black transition-all text-center">Apply Now</Link>
      </div>
    </div>

    {/* DELEGATION APPLY (AÇIK) */}
    <div className="group relative bg-white/[0.03] border border-white/10 p-10 rounded-[3rem] transition-all duration-500 hover:scale-[1.02] hover:bg-white/[0.05] flex flex-col items-center text-center">
      <div className="bg-white/10 text-white text-[10px] font-black px-4 py-1.5 rounded-full mb-8 tracking-[0.3em] uppercase">Now Open</div>
      <h3 className="text-4xl font-black mb-4 uppercase tracking-tighter">Delegation <br/> <span className="text-blue-500">Application</span></h3>
      <p className="text-white/40 text-xs leading-relaxed mb-10 font-medium">Register as a group and strengthen your team's presence.</p>
      <div className="w-full h-px bg-white/5 mb-10" />
      <ul className="text-[10px] space-y-4 mb-12 text-left w-full font-black tracking-widest text-white/60">
        <li className="flex items-center gap-3"><span className="text-blue-500">●</span> GROUP DISCOUNTS</li>
      </ul>
      {/* BURAYA DELEGATION FORM LİNKİNİ KOY AGA */}
      <Link href="https://forms.gle/MstbFBeNA1rtyjoj6" className="mt-auto w-full bg-white text-black py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] hover:bg-blue-600 hover:text-white transition-all text-center">Apply as Group</Link>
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