"use client";
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Home() {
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

  return (
    <main className="min-h-screen bg-[#0a111a] text-white selection:bg-[#d4af37] selection:text-black font-sans overflow-x-hidden">
      
      {/* 1. ARKA PLAN VİDEO */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <video autoPlay muted loop playsInline className="w-full h-full object-cover opacity-20">
          <source src="/video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[#0a111a]/60" />
      </div>

      {/* 2. NAVBAR (PC stabil, Mobil Tetikleyici) */}
      <nav className="fixed top-0 left-0 w-full z-[100] px-6 py-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center relative">
          <Link href="/" className="relative flex items-center gap-4 group z-[110]">
            <Image src="/logo.jpeg" alt="Logo" width={48} height={48} className="rounded-xl border border-white/10 shadow-2xl" />
            <span className="text-2xl font-black tracking-tighter uppercase leading-none">
              ARENA <span className="text-blue-500">MUN</span>
            </span>
          </Link>

          {/* PC Nav (Aynı Kalsın Dediğin Kısım) */}
          <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-1 bg-white/[0.03] backdrop-blur-md border border-white/10 p-1.5 rounded-2xl">
            {['Home', 'Our Teams', 'Committees'].map((item) => {
              const path = item === 'Our Teams' ? '/ourteams' : item === 'Committees' ? '/committees' : '/';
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
            <Link href="/apply" className="hidden md:flex bg-white px-8 py-3 rounded-xl hover:bg-blue-600 hover:text-white transition-all">
              <span className="text-black font-black tracking-widest text-[10px] uppercase">Apply Now</span>
            </Link>
            <button onClick={() => setIsMenuOpen(true)} className="md:hidden flex flex-col items-center justify-center gap-1.5 bg-blue-600 p-3 rounded-xl active:scale-90 transition-transform">
              <div className="w-6 h-[2px] bg-white" />
              <div className="w-6 h-[2px] bg-white" />
            </button>
          </div>
        </div>
      </nav>

      {/* 3. HERO & SAYAÇ */}
      <section className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-4 pt-20">
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 uppercase">ARENA <span className="text-blue-500">MUN</span></h1>
        {sure && (
          <div className="flex gap-4 md:gap-10">
            {[{v:sure.gun,l:"Days"},{v:sure.saat,l:"Hours"},{v:sure.dakika,l:"Min"},{v:sure.saniye,l:"Sec"}].map((item,i)=>(
              <div key={i} className="flex flex-col items-center">
                <span className="text-4xl md:text-[9rem] font-black leading-none">{item.v.toString().padStart(2,'0')}</span>
                <span className="text-[8px] md:text-xs font-bold text-white/30 tracking-widest mt-2">{item.l}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 4. SECRETARIAT (RESİM.PNG ARKA PLANDA) */}
      <section className="relative z-10 py-32 bg-[#0a111a]/95 backdrop-blur-md">
        <div className="absolute inset-0 opacity-[0.12] pointer-events-none z-0">
          <Image src="/resim.png" alt="pattern" fill className="object-cover" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-black text-center mb-20">Letters From <span className="text-blue-500">Secretariat</span></h2>
          <div className="grid md:grid-cols-2 gap-10">
            {[
              { isim: "Asude Kaciroglu", unvan: "Secretary-General", foto: "/resim/asude.jpeg", msg: "Arena MUN'26, diplomasiyi kağıt üzerinden çıkarıp gerçek bir deneyime dönüştürmek için tasarlandı." },
              { isim: "Kuzey Ertem", unvan: "Director-General", foto: "/resim/kuzey.jpeg", msg: "Organizasyonun her aşamasında mükemmelliği hedefledik. Akademik kalitenin zirvesi sizi bekliyor." }
            ].map((kisi, i) => (
              <div key={i} className="flex flex-col md:flex-row items-center gap-8 bg-white/5 border border-white/10 p-10 rounded-[2.5rem] backdrop-blur-xl transition-all hover:border-blue-500/50">
                <div className="relative w-40 h-40 shrink-0">
                  <Image src={kisi.foto} alt={kisi.isim} fill className="object-cover rounded-3xl grayscale hover:grayscale-0 transition-all duration-500 shadow-2xl" />
                </div>
                <div className="text-center md:text-left">
                  <span className="text-blue-400 font-bold text-[9px] uppercase tracking-widest">{kisi.unvan}</span>
                  <h4 className="text-2xl font-black mt-2 mb-4 tracking-tight">{kisi.isim}</h4>
                  <p className="text-white/50 text-[13px] italic leading-relaxed">"{kisi.msg}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FOOTER */}
      <footer className="relative z-10 py-12 border-t border-white/5 text-center bg-black">
        <p className="text-[10px] tracking-[0.5em] text-white/20 uppercase font-black">© 2026 ARENA MUN</p>
      </footer>

      {/* 6. MOBİL ÖZEL MENÜ (Mavi, Hızlı, Logolu) */}
      <div 
        className={`fixed inset-0 z-[200] bg-blue-600 transition-transform duration-[400ms] ease-in-out md:hidden
          ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Arkadaki Şeffaf Logo */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.07] pointer-events-none">
          <Image src="/logo.jpeg" alt="Watermark" width={600} height={600} className="object-contain grayscale brightness-200" />
        </div>

        {/* Sağ Üst Kapama Butonu */}
        <button 
          onClick={() => setIsMenuOpen(false)}
          className="absolute top-10 right-8 w-14 h-14 flex items-center justify-center bg-white/10 rounded-full text-white text-2xl z-[210] active:scale-90 transition-transform"
        >
          ✕
        </button>

        {/* Menü Linkleri (Animasyonlu) */}
        <div className="relative z-[205] h-full flex flex-col justify-center px-12 gap-8">
          {['Home', 'Our Teams', 'Committees'].map((item, index) => {
            const path = item === 'Our Teams' ? '/ourteams' : item === 'Committees' ? '/committees' : '/';
            return (
              <Link 
                key={item} 
                href={path} 
                onClick={() => setIsMenuOpen(false)}
                className={`text-5xl font-black uppercase tracking-tighter text-white transition-all duration-500 transform
                  ${isMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}`}
                style={{ transitionDelay: `${index * 50 + 150}ms` }}
              >
                {item}
              </Link>
            );
          })}
          
          <Link 
            href="/apply" 
            onClick={() => setIsMenuOpen(false)}
            className={`mt-6 w-fit px-10 py-4 bg-white text-blue-600 font-black rounded-xl uppercase tracking-widest text-[10px] shadow-2xl transition-all duration-500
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