"use client";
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function OurTeams() {
  const pathname = usePathname();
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
      
      {/* 1. ARKA PLAN VİDEO VE GRADIENT */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <video autoPlay muted loop playsInline className="w-full h-full object-cover opacity-20">
          <source src="/video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-[#0a111a]/50 to-[#0a111a]" />
      </div>

      {/* 2. NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-[100] px-6 py-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center relative">
          <Link href="/" className="relative flex items-center gap-4 group z-[110]">
            <Image src="/logo.jpeg" alt="Logo" width={48} height={48} className="rounded-xl border border-white/10 shadow-2xl" />
            <span className="text-2xl font-black tracking-tighter uppercase leading-none">
              ARENA <span className="text-blue-500">MUN</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-1 bg-white/[0.03] backdrop-blur-2xl border border-white/10 p-1.5 rounded-2xl shadow-2xl">
            {['Home', 'Our Teams', 'Committees'].map((item) => {
              const path = item === 'Home' ? '/' : item === 'Our Teams' ? '/ourteams' : '/committees';
              const isActive = pathname === path;
              return (
                <Link key={item} href={path} className={`relative px-6 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 ${isActive ? 'text-white' : 'text-white/40 hover:text-white'}`}>
                  {item}
                  {isActive && <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1/2 h-[2px] bg-blue-500 shadow-[0_0_10px_#3b82f6]" />}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-6 z-[110]">
            <Link href="/apply" className="hidden md:flex bg-white px-8 py-3 rounded-xl hover:bg-blue-600 hover:text-white transition-all duration-300">
              <span className="text-black font-black tracking-widest text-[10px] uppercase">Apply Now</span>
            </Link>
            {/* Mobil Hamburger */}
            <button onClick={() => setIsMenuOpen(true)} className="md:hidden flex flex-col items-center justify-center gap-1.5 bg-blue-600 p-3 rounded-xl active:scale-90 transition-transform shadow-lg">
              <div className="w-6 h-[2px] bg-white" />
              <div className="w-6 h-[2px] bg-white" />
            </button>
          </div>
        </div>
      </nav>

      {/* 3. HERO SECTION */}
      <section className="relative z-10 pt-48 pb-20 flex flex-col items-center min-h-screen justify-center text-center px-6">
        <h1 className="text-6xl md:text-[9rem] font-black tracking-tighter uppercase leading-[0.8] drop-shadow-2xl mb-8">
          MEET THE <br />
          <span className="text-blue-500">TEAM</span>
        </h1>
        
        {/* SAYAÇ */}
        {sure && (
          <div className="flex items-center gap-4 md:gap-16 opacity-80 scale-90 md:scale-100">
            {[{v:sure.gun,l:"DAYS"},{v:sure.saat,l:"HOURS"},{v:sure.dakika,l:"MINS"},{v:sure.saniye,l:"SECS"}].map((item, i, arr) => (
              <div key={i} className="flex items-center gap-4 md:gap-16">
                <div className="flex flex-col items-center">
                  <span className="text-5xl md:text-[7rem] font-black tracking-tighter leading-none text-white">{item.v.toString().padStart(2, '0')}</span>
                  <span className="text-[10px] font-bold text-blue-500 tracking-[0.3em] uppercase mt-4">{item.l}</span>
                </div>
                {i !== arr.length - 1 && <span className="text-2xl md:text-5xl font-light text-white/10">:</span>}
              </div>
            ))}
          </div>
        )}

        <div className="mt-20 px-8 py-3 border border-white/10 bg-white/5 backdrop-blur-md rounded-full">
            <span className="text-[10px] font-bold tracking-[0.4em] text-blue-400 uppercase">Arena Model United Nations '26</span>
        </div>
      </section>

      {/* 4. SECRETARIAT LETTERS SECTION */}
      <section className="relative z-10 py-32 bg-[#0a111a]/95 backdrop-blur-md overflow-hidden">
        {/* Arka Plan Deseni (Pattern) */}
        <div className="absolute inset-0 opacity-[0.12] pointer-events-none mix-blend-screen z-0">
          <Image src="/resim.png" alt="pattern" fill className="object-cover scale-110" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">Letters From <span className="text-blue-500">Secretariat</span></h2>
            <div className="w-20 h-1 bg-blue-500 mx-auto mt-8 rounded-full shadow-[0_0_15px_#3b82f6]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {executiveTeam.map((member, i) => (
              <div key={i} className="group relative bg-white/[0.02] border border-white/5 p-8 md:p-12 rounded-[3.5rem] backdrop-blur-3xl hover:border-blue-500/30 transition-all duration-500">
                <div className="flex flex-col md:flex-row items-center gap-10">
                  <div className="relative w-48 h-48 md:w-56 md:h-56 shrink-0 rounded-[2.5rem] overflow-hidden border-2 border-white/5">
                    <Image src={member.foto} alt={member.ad} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                  </div>
                  <div className="text-center md:text-left">
                    <span className="text-[9px] font-black tracking-[0.3em] text-blue-400 uppercase bg-blue-500/10 px-4 py-1 rounded-full">{member.unvan}</span>
                    <h3 className="text-3xl md:text-4xl font-black uppercase mt-6 mb-6 tracking-tight">{member.ad}</h3>
                    <p className="text-white/50 text-sm leading-relaxed italic border-l-2 border-blue-600/30 pl-6">"{member.desc}"</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MANAGEMENT GRID SECTION */}
      <section className="relative z-10 py-32 bg-[#0a111a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">Management <span className="text-blue-500">Level</span></h2>
            <div className="h-1 w-24 bg-blue-500 mx-auto mt-6 rounded-full" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {departmentalHeads.map((head, i) => (
              <div key={i} className="group relative bg-white/[0.03] border border-white/10 p-6 rounded-[2.5rem] flex flex-col items-center text-center backdrop-blur-md hover:-translate-y-3 transition-all duration-500">
                <div className="relative w-full aspect-square mb-6 rounded-[1.8rem] overflow-hidden">
                  <Image src={head.foto} alt={head.ad} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                </div>
                <h4 className="text-lg font-black uppercase tracking-tight mb-3 min-h-[3rem] flex items-center">{head.ad}</h4>
                <div className="px-4 py-1.5 rounded-full bg-blue-500/5 border border-blue-500/10 group-hover:bg-blue-500 transition-colors">
                  <span className="text-[8px] font-black tracking-widest text-blue-500 group-hover:text-white uppercase transition-colors">{head.unvan}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. MOBİL ÖZEL MENÜ (Mavi, Hızlı, Logolu) */}
      <div className={`fixed inset-0 z-[200] bg-blue-600 transition-transform duration-[400ms] ease-in-out md:hidden ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.07] pointer-events-none">
          <Image src="/logo.jpeg" alt="Watermark" width={600} height={600} className="object-contain grayscale brightness-200" />
        </div>
        <button onClick={() => setIsMenuOpen(false)} className="absolute top-10 right-8 w-14 h-14 flex items-center justify-center bg-white/10 rounded-full text-white text-2xl z-[210] active:scale-90 transition-transform">✕</button>
        <div className="relative z-[205] h-full flex flex-col justify-center px-12 gap-8">
          {['Home', 'Our Teams', 'Committees'].map((item, index) => {
            const path = item === 'Home' ? '/' : item === 'Our Teams' ? '/ourteams' : '/committees';
            const isActive = pathname === path;
            return (
              <Link key={item} href={path} onClick={() => setIsMenuOpen(false)}
                className={`text-5xl font-black uppercase tracking-tighter transition-all duration-500 transform ${isMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'} ${isActive ? 'text-white underline decoration-white/30' : 'text-white'}`}
                style={{ transitionDelay: `${index * 50 + 150}ms` }}
              >
                {item}
              </Link>
            );
          })}
          <Link href="/apply" onClick={() => setIsMenuOpen(false)} className={`mt-6 w-fit px-10 py-4 bg-white text-blue-600 font-black rounded-xl uppercase tracking-widest text-[10px] shadow-2xl transition-all duration-500 ${isMenuOpen ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`} style={{ transitionDelay: '350ms' }}>Apply Now</Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 py-20 border-t border-white/5 text-center bg-black/40">
        <Image src="/logo.jpeg" alt="footer logo" width={40} height={40} className="mx-auto grayscale opacity-20 hover:opacity-100 transition-opacity mb-10" />
        <p className="text-[10px] tracking-[0.5em] text-white/20 uppercase font-black">Arena MUN 2026 • Redefining Diplomacy</p>
      </footer>
    </main>
  );
}