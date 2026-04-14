"use client";
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Committees() {
  const pathname = usePathname();
  // 1. EKSİK OLAN STATE: Menünün açık/kapalı durumunu kontrol eder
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
    { ad: "N.A.B.", tamAd: "National Assembly of Bulgaria", tag: "Regional Body", resim: "/resim/nab.jpeg" }
  ];

  const ilkGrup = komiteler.slice(0, 4);
  const ikinciGrup = komiteler.slice(4);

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

          {/* PC Nav */}
          <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-1 bg-white/[0.03] backdrop-blur-2xl border border-white/10 p-1.5 rounded-2xl shadow-2xl z-[110]">
            {['Home', 'Our Teams', 'Committees'].map((item) => (
              <Link key={item} href={item === 'Home' ? '/' : item === 'Our Teams' ? '/ourteams' : '/committees'} className="px-6 py-2.5 text-[10px] font-black uppercase tracking-[0.2em]">{item}</Link>
            ))}
          </div>

          <div className="flex items-center gap-4 z-[110]">
            <Link href="/apply" className="hidden md:flex bg-white px-8 py-3 rounded-xl">
              <span className="text-black font-black tracking-widest text-[10px] uppercase">Apply Now</span>
            </Link>
            
            {/* 2. EKSİK OLAN TETİKLEYİCİ: Mobil Hamburger Butonu */}
            <button 
              onClick={() => setIsMenuOpen(true)} 
              className="md:hidden flex flex-col items-center justify-center gap-1.5 bg-blue-600 p-3 rounded-xl active:scale-90 transition-transform"
            >
              <div className="w-6 h-[2px] bg-white" />
              <div className="w-6 h-[2px] bg-white" />
            </button>
          </div>
        </div>
      </nav>

      {/* 2. SAYAÇ BÖLÜMÜ */}
      <section className="relative z-10 h-screen flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-6xl md:text-[9rem] font-black tracking-tighter uppercase leading-[0.8] drop-shadow-2xl mb-12">OUR <br /><span className="text-blue-500">COMMITTEES</span></h1>
        {sure && (
          <div className="flex items-center gap-4 md:gap-16 opacity-80 scale-90 md:scale-100">
            {[{v:sure.gun,l:"DAYS"},{v:sure.saat,l:"HOURS"},{v:sure.dakika,l:"MINS"},{v:sure.saniye,l:"SECS"}].map((item, i, arr) => (
              <div key={i} className="flex items-center gap-4 md:gap-16">
                <div className="flex flex-col items-center">
                  <span className="text-5xl md:text-[7rem] font-black tracking-tighter leading-none">{item.v.toString().padStart(2, '0')}</span>
                  <span className="text-[10px] font-bold text-blue-500 tracking-[0.3em] uppercase mt-4">{item.l}</span>
                </div>
                {i !== arr.length - 1 && <span className="text-2xl md:text-5xl font-light text-white/10">:</span>}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 3. BİRİNCİ KOMİTE GRUBU + BOYDAN BOYA RESİM 1 */}
      <section className="relative z-20 py-24 bg-[#0a111a]/95 backdrop-blur-md overflow-hidden">
        <div className="absolute inset-0 opacity-[0.12] pointer-events-none z-0">
          <Image src="/resim.png" alt="pattern 1" fill className="object-cover" priority />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
             <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter italic">Explore the <span className="text-blue-500">Agendas</span></h2>
             <div className="w-20 h-1 bg-blue-500 mx-auto mt-8 rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {ilkGrup.map((komite, i) => (
               <CommitteeCard key={i} komite={komite} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. İKİNCİ KOMİTE GRUBU + BOYDAN BOYA RESİM 2 */}
      <section className="relative z-20 py-24 bg-[#0a111a]/95 backdrop-blur-md overflow-hidden">
        <div className="absolute inset-0 opacity-[0.10] pointer-events-none z-0">
          <Image src="/resim.png" alt="pattern 2" fill className="object-cover rotate-180 scale-110" priority />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {ikinciGrup.map((komite, i) => (
               <CommitteeCard key={i} komite={komite} isLast={i === ikinciGrup.length - 1} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. MOBİL ÖZEL MENÜ (ARTIK ÇALIŞIYOR) */}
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
                className={`text-5xl font-black uppercase tracking-tighter transition-all duration-500 transform ${isMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'} ${isActive ? 'text-white underline decoration-white/30' : 'text-white/80 hover:text-white'}`}
                style={{ transitionDelay: `${index * 50 + 150}ms` }}
              >
                {item}
              </Link>
            );
          })}
          <Link href="/apply" onClick={() => setIsMenuOpen(false)} className={`mt-6 w-fit px-10 py-4 bg-white text-blue-600 font-black rounded-xl uppercase tracking-widest text-[10px] shadow-2xl transition-all duration-500 ${isMenuOpen ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`} style={{ transitionDelay: '350ms' }}>Apply Now</Link>
        </div>
      </div>

      <footer className="relative z-20 py-20 border-t border-white/5 text-center bg-black">
        <p className="text-[10px] tracking-[0.5em] text-white/20 uppercase font-black">Arena MUN 2026 • Redefining Diplomacy</p>
      </footer>
    </main>
  );
}

// Committees ana sayfanızdaki (page.tsx) fonksiyonu bununla değiştir kanka
function CommitteeCard({ komite, isLast }: { komite: any, isLast?: boolean }) {
  // Bu satır "UN Women" -> "unwomen" yapar, klasör isminle eşleşir.
  const slug = komite.ad.toLowerCase().trim().replace(/\s+/g, '-');

  return (
    <Link 
      href={`/committees/${slug}`}
      className={`group relative h-[400px] md:h-[450px] rounded-[3rem] overflow-hidden border border-white/5 hover:border-blue-500/30 transition-all duration-700 shadow-2xl bg-white/[0.01] backdrop-blur-sm ${isLast ? 'md:col-span-2 md:max-w-xl md:mx-auto w-full' : ''}`}
    >
      {/* Kart içeriği aynı kalıyor... */}
      <div className="absolute inset-0 z-0">
        <Image src={komite.resim} alt={komite.ad} fill className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 opacity-20 group-hover:opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a111a] via-transparent to-transparent" />
      </div>
      <div className="relative z-10 h-full p-10 flex flex-col justify-end">
        <span className="px-3 py-1 bg-blue-600/20 border border-blue-500/30 text-[8px] font-black tracking-widest uppercase rounded-full text-blue-400 w-fit mb-4">{komite.tag}</span>
        <h2 className="text-4xl font-black uppercase tracking-tighter leading-none mb-2 group-hover:text-blue-400 transition-colors">{komite.ad}</h2>
        <h3 className="text-[10px] font-bold text-white/40 uppercase tracking-[0.1em] mb-4">{komite.tamAd}</h3>
      </div>
    </Link>
  );
}
