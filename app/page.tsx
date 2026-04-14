"use client";
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const [sure, setSure] = useState<{gun:number, saat:number, dakika:number, saniye:number} | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    // 16 Mayıs 2026 Arena MUN Başlangıç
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
    { ad: "DISEC", resim: "/insanhaklari.jpeg", desc: "Silahsızlanma ve Uluslararası Güvenlik Komitesi." },
    { ad: "ECOFIN", resim: "/sanat.jpeg", desc: "Ekonomi ve Finansal konularda küresel kriz yönetimi." },
    { ad: "UNICEF", resim: "/egitim.jpeg", desc: "Çocuk hakları ve geleceğin eğitim modelleri." },
    { ad: "Crisis: Historical", resim: "/azerbeycanermenistan.jpeg", desc: "Tarihin akışını değiştirecek diplomatik kriz simülasyonu." }
  ];

  return (
    <main className="min-h-screen bg-[#0a111a] text-white selection:bg-[#d4af37] selection:text-black font-sans overflow-x-hidden">
      
      {/* Background Video Section (Hero Arkası) */}
      <div className="fixed inset-0 z-0">
        <video autoPlay muted loop playsInline className="w-full h-full object-cover opacity-30">
          <source src="/video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a111a]/80 via-transparent to-[#0a111a]" />
      </div>
{/* Navbar - Arena Style Redesign */}
<nav className="fixed top-0 left-0 w-full z-[100] px-6 py-8">
  <div className="max-w-7xl mx-auto flex justify-between items-center relative">
    
    {/* Sol Taraf: Logo ve İsim */}
    <Link href="/" className="relative flex items-center gap-4 group z-20">
      {/* Logo Arkası Parlama */}
      <div className="absolute -inset-2 bg-blue-600/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative">
        <Image 
          src="/logo.jpeg" 
          alt="Logo" 
          width={48} 
          height={48} 
          className="rounded-xl border border-white/10 group-hover:border-blue-500/50 group-hover:rotate-[15deg] transition-all duration-500 shadow-2xl" 
        />
        {/* Canlılık efekti için küçük bir nokta */}
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 border-2 border-[#0a111a] rounded-full animate-pulse" />
      </div>

      <div className="flex flex-col">
        <span className="text-2xl font-black tracking-tighter uppercase leading-none bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-blue-400 group-hover:to-blue-600 transition-all">
          ARENA <span className="text-blue-500">MUN</span>
        </span>
      </div>
    </Link>

    {/* Orta Taraf: Linkler (Yüzen Panel) */}
   {/* Orta Taraf: Linkler (Yüzen Panel) */}
<div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-1 bg-white/[0.03] backdrop-blur-2xl border border-white/10 p-1.5 rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
  {['Home', 'Our Teams', 'Committees'].map((item) => {
    // Sayfa yollarını burada belirliyoruz
    let path = "/";
    if (item === 'Our Teams') path = "/ourteams";
    if (item === 'Committees') path = "/committees";

    return (
      <Link 
        key={item} 
        href={path}
        className="relative px-6 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] text-white/40 hover:text-white transition-all duration-300 group/item"
      >
        <span className="relative z-10">{item}</span>
        {/* Alt çizgi efekti */}
        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-blue-500 group-hover/item:w-1/2 transition-all duration-300 shadow-[0_0_10px_#3b82f6]" />
      </Link>
    );
  })}
</div>

    {/* Sağ Taraf: Apply Butonu */}
    <div className="flex items-center gap-6 z-20">
      <Link 
        href="/apply" 
        className="hidden md:flex relative group items-center justify-center overflow-hidden bg-white px-8 py-3 rounded-xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.4)]"
      >
        {/* Buton Hover Kayma Efekti */}
        <div className="absolute inset-0 bg-blue-600 translate-y-[101%] group-hover:translate-y-0 transition-transform duration-300" />
        <span className="relative z-10 text-black group-hover:text-white font-black tracking-widest text-[10px] uppercase">
          Apply Now
        </span>
      </Link>

      {/* Hamburger Menu - Daha Agresif */}
      <button 
        onClick={() => setIsMenuOpen(true)} 
        className="md:hidden w-12 h-12 flex flex-col items-center justify-center gap-1.5 bg-white/5 border border-white/10 rounded-xl group active:scale-90 transition-all"
      >
        <div className="w-6 h-[2px] bg-blue-500 rounded-full group-hover:w-4 transition-all" />
        <div className="w-4 h-[2px] bg-white rounded-full group-hover:w-6 transition-all" />
        <div className="w-6 h-[2px] bg-blue-500 rounded-full group-hover:w-4 transition-all" />
      </button>
    </div>

  </div>
</nav>

     {/* Hero Section */}
<section className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-4 pt-20"> {/* pt-20 ile biraz aşağı ittirdik */}
  
  {/* Üst Başlıklar - Daha kompakt ve şık */}
  <div className="mb-20 group"> {/* mb-12'den mb-20'ye çıkardık, arayı açtık */}
    <h1 className="text-5xl md:text-8xl font-black tracking-[-0.05em] leading-none mb-6 drop-shadow-2xl uppercase transition-all duration-500 group-hover:tracking-normal">
      ARENA <span className="text-blue-500 inline-block group-hover:skew-x-[-10deg] transition-transform">MUN</span>
    </h1>
    
    <div className="flex items-center justify-center gap-4">
      <div className="h-[1px] w-8 bg-blue-500/50" />
      <p className="text-[10px] md:text-sm text-blue-400 font-black tracking-[0.6em] uppercase opacity-80">
        Arena Model United Nations '26
      </p>
      <div className="h-[1px] w-8 bg-blue-500/50" />
    </div>
  </div>
  
  {/* Devasa Arena Countdown - Konumu ve Oranları Revize Edildi */}
  <div className={`flex items-center justify-center transition-all duration-1000 delay-300 ${sure ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
    {sure && (
      <div className="flex items-start gap-3 md:gap-10">
        {[
          { v: sure.gun, l: "Days" },
          { v: sure.saat, l: "Hours" },
          { v: sure.dakika, l: "Minutes" },
          { v: sure.saniye, l: "Seconds" },
        ].map((item, i, arr) => (
          <div key={i} className="flex items-start gap-3 md:gap-10">
            {/* Sayı ve Etiket Grubu */}
            <div className="flex flex-col items-center group/time">
              {/* Sayı: Boyutu md:text-[9rem]'e çektim, daha kontrollü */}
              <span className="text-5xl md:text-[9rem] font-black tracking-tighter leading-none text-white transition-all duration-500 group-hover/time:text-blue-500">
                {item.v.toString().padStart(2, '0')}
              </span>
              {/* Etiket */}
              <span className="text-[8px] md:text-xs font-bold text-white/30 tracking-[0.4em] uppercase mt-4">
                {item.l}
              </span>
            </div>

            {/* Ayırıcı İki Nokta */}
            {i !== arr.length - 1 && (
              <span className="text-3xl md:text-[6rem] font-light text-blue-500/30 leading-none mt-2">
                :
              </span>
            )}
          </div>
        ))}
      </div>
    )}
  </div>

  {/* Alt Tarih Bandı */}
  <div className="mt-24 relative group">
    <div className="absolute -inset-4 bg-blue-600/5 blur-2xl rounded-full group-hover:bg-blue-600/10 transition-colors" />
    <div className="relative bg-white/[0.03] border border-white/10 backdrop-blur-md px-10 py-4 rounded-2xl shadow-2xl">
       <span className="text-blue-400 font-black tracking-[0.3em] text-[10px] md:text-xs uppercase">
          May 16<span className="text-white/20 px-2">•</span>18, 2026
       </span>
    </div>
  </div>

</section>
      {/* Letters / Secretariat Section */}
{/* Letters / Secretariat Section */}
<section className="relative z-10 py-32 overflow-hidden bg-[#0a111a]">
  
  {/* ARKA PLAN KATMANLARI */}
  {/* 1. Senin resmin (Pattern olarak) */}
  <div className="absolute inset-0 opacity-[0.15] pointer-events-none mix-blend-screen">
    <Image 
      src="/resim.png" 
      alt="background pattern" 
      fill 
      className="object-cover scale-110" 
    />
  </div>
  
  {/* 2. Mesh Gradient (Derinlik için mavi parlamalar) */}
  <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none" />
  <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-cyan-600/10 blur-[100px] rounded-full pointer-events-none" />

  <div className="relative z-10 max-w-7xl mx-auto px-6">
    <div className="text-center mb-24">
      <h3 className="text-blue-500 text-xs font-black tracking-[0.5em] uppercase mb-4">Executive Presence</h3>
      <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6 uppercase">
        Letters From <span className="text-blue-500">Secretariat</span>
      </h2>
      <div className="h-1.5 w-24 bg-gradient-to-r from-blue-600 to-cyan-400 mx-auto rounded-full shadow-[0_0_20px_rgba(37,99,235,0.5)]" />
    </div>
    
    <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
      {[
        { 
          isim: "Asude Kaciroglu", 
          unvan: "Secretary-General", 
          foto: "/resim/asude.jpeg", 
          insta: "https://instagram.com/asudekaciroglu", 
          msg: "Arena MUN'26, diplomasiyi kağıt üzerinden çıkarıp gerçek bir deneyime dönüştürmek için tasarlandı. Sizleri bu vizyonun bir parçası olmaya davet ediyorum." 
        },
        { 
          isim: "Kuzey Ertem", 
          unvan: "Director-General", 
          foto: "/resim/kuzey.jpeg", 
          insta: "https://instagram.com/kuzey_ertm", 
          msg: "Organizasyonun her aşamasında mükemmelliği hedefledik. Akademik kalitenin ve sosyal ağın zirve yapacağı bir konferans bizi bekliyor." 
        }
      ].map((kisi, i) => (
        <div key={i} className="group relative">
          {/* Kartın dış ışıması */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-blue-400 rounded-[3rem] blur opacity-10 group-hover:opacity-30 transition duration-1000"></div>
          
          <div className="relative flex flex-col md:flex-row items-center gap-8 bg-[#0d1520]/60 border border-white/10 p-10 rounded-[3rem] backdrop-blur-xl transition-all duration-500 group-hover:-translate-y-2 group-hover:border-blue-500/50 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            
            {/* Fotoğraf Alanı */}
            <div className="relative w-48 h-48 shrink-0">
              <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden shadow-2xl z-10 border-2 border-white/5 group-hover:border-blue-400/40 transition-all duration-500">
                <Image 
                  src={kisi.foto} 
                  alt={kisi.isim} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                />
              </div>
              
              {/* Instagram Butonu */}
              <a 
                href={kisi.insta} 
                target="_blank" 
                rel="noopener noreferrer"
                className="absolute -bottom-2 -right-2 z-20 bg-white text-black p-3.5 rounded-2xl shadow-2xl scale-0 group-hover:scale-100 transition-all duration-500 hover:bg-blue-500 hover:text-white"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>

            {/* Yazı Alanı */}
            <div className="flex flex-col flex-1 text-center md:text-left">
              <div className="inline-block mx-auto md:mx-0 w-fit px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 mb-4">
                <span className="text-blue-400 font-bold text-[9px] uppercase tracking-[0.3em]">{kisi.unvan}</span>
              </div>
              
              <h4 className="text-3xl font-black mb-4 tracking-tight group-hover:text-blue-400 transition-colors duration-300">{kisi.isim}</h4>
              
              <div className="relative">
                <span className="absolute -top-6 -left-6 text-7xl font-serif text-blue-500/10 pointer-events-none select-none">“</span>
                <p className="text-white/60 text-[14px] leading-relaxed font-medium italic relative z-10">
                  {kisi.msg}
                </p>
              </div>
            </div>

          </div>
        </div>
      ))}
    </div>
  </div>
</section>
      {/* Footer */}
      <footer className="relative z-10 py-12 border-t border-white/5 text-center bg-black/50">
        <p className="text-[10px] tracking-[0.5em] text-white/20 uppercase">
          © 2026 ARENA MUN | Designed by Eray Caner Ceylan
        </p>
      </footer>

      {/* Mobile Menu (Gelişmiş versiyondan kopyalandı) */}
      {/* Mobile Menu - Redesign */}
<div className={`fixed inset-0 z-[200] bg-[#0a111a] backdrop-blur-3xl transition-all duration-[800px] ease-[cubic-bezier(0.85,0,0.15,1)] ${isMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'} md:hidden flex flex-col items-center justify-center`}>
  
  {/* Arka Planda Fluluğu Artırılmış Devasa Logo Silüeti */}
  <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
    <Image src="/logo.jpeg" alt="watermark" width={600} height={600} className="grayscale" />
  </div>

  {/* Kapat Butonu - Daha Modern */}
  <button 
    onClick={() => setIsMenuOpen(false)} 
    className="absolute top-10 right-10 group flex items-center gap-2"
  >
    <span className="text-[10px] font-black tracking-[0.3em] text-blue-500/50 group-hover:text-blue-500 transition-colors">CLOSE</span>
    <div className="w-10 h-10 flex items-center justify-center bg-white/5 border border-white/10 rounded-full group-hover:rotate-90 transition-transform duration-500">
      <div className="relative w-4 h-4">
        <div className="absolute top-1/2 left-0 w-full h-[2px] bg-white rotate-45" />
        <div className="absolute top-1/2 left-0 w-full h-[2px] bg-white -rotate-45" />
      </div>
    </div>
  </button>

  {/* Menü Linkleri */}
  {/* Mobile Menu - Animasyonlu Versiyon */}
{/* Mobile Menu - Bug-Free Versiyon */}
<div 
  className={`fixed inset-0 z-[200] bg-[#0a111a] transition-all duration-[600ms] ease-[cubic-bezier(0.22, 1, 0.36, 1)] 
    ${isMenuOpen 
      ? 'translate-x-0 opacity-100 pointer-events-auto' 
      : 'translate-x-full opacity-0 pointer-events-none'
    }`}
>
  
  {/* Arka Plan Logo - Sadece Açılırken Zoom Yapsın */}
  <div className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-all duration-1000 
    ${isMenuOpen ? 'scale-110 opacity-[0.05]' : 'scale-75 opacity-0'}`}>
    <Image src="/logo.jpeg" alt="watermark" width={600} height={600} className="grayscale" />
  </div>

  {/* Kapat Butonu */}
  <button 
    onClick={() => setIsMenuOpen(false)} 
    className="absolute top-10 right-10 z-[210] p-4 group"
  >
    <div className="flex flex-col items-end gap-1">
      <span className="text-[10px] font-black tracking-[0.3em] text-blue-500 mb-1">CLOSE</span>
      <div className="w-8 h-[2px] bg-white group-hover:bg-blue-500 transition-colors" />
      <div className="w-5 h-[2px] bg-white group-hover:bg-blue-500 transition-colors" />
    </div>
  </button>

 <div className="relative z-10 flex flex-col items-center justify-center h-full gap-8">
  {['Home', 'Our Teams', 'Committees'].map((item, index) => (
    <Link 
      key={item} 
      // BURASI KRİTİK: Our Teams ise '/teams' sayfasına git, değilse ID'ye kay
      href={item === 'Our Teams' ? '/ourteams' : `#${item.toLowerCase().replace(/\s+/g, '')}`} 
      
      onClick={() => setIsMenuOpen(false)} // Menüyü kapatmayı unutma
      className={`group relative transition-all duration-500
        ${isMenuOpen 
          ? 'opacity-100 translate-y-0 blur-0' 
          : 'opacity-0 translate-y-10 blur-md'}`}
      style={{ 
        transitionDelay: isMenuOpen ? `${(index + 1) * 100}ms` : '0ms' 
      }}
    >
      <div className="flex items-start">
        <span className="text-blue-600/40 text-xs font-black italic mt-2 mr-4">
          0{index + 1}
        </span>
        <span className="text-5xl font-black tracking-tighter uppercase group-hover:text-blue-500 transition-colors">
          {item}
        </span>
      </div>
    </Link>
  ))}
</div>
    <div 
  className={`mt-10 transition-all duration-700 
    ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
  style={{ transitionDelay: isMenuOpen ? '450ms' : '0ms' }} // Linklerden hemen sonra fırlasın
>
  <Link 
    href="/apply" 
    onClick={() => setIsMenuOpen(false)}
    className="group relative inline-flex items-center justify-center px-12 py-5 overflow-hidden font-black tracking-[0.3em] text-white uppercase transition-all duration-300 bg-blue-600 rounded-2xl hover:bg-blue-700 hover:ring-4 hover:ring-blue-500/30 hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(37,99,235,0.3)]"
  >
    {/* Parlama Efekti */}
    <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
    
    <span className="relative">Apply Now</span>
    
    {/* Küçük Ok İkonu */}
    <svg 
      className="relative w-5 h-5 ml-3 transition-transform duration-300 group-hover:translate-x-2" 
      fill="none" 
      stroke="currentColor" 
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 7l5 5m0 0l-5 5m5-5H6" />
    </svg>
  </Link>
</div>
  </div>

  {/* Alt Bilgi */}
  <div className={`absolute bottom-12 left-1/2 -translate-x-1/2 transition-all duration-700 
    ${isMenuOpen ? 'opacity-100' : 'opacity-0'}`}
    style={{ transitionDelay: isMenuOpen ? '500ms' : '0ms' }}
  >
    <span className="text-[10px] font-black tracking-[0.8em] text-blue-500/50 uppercase">
      Arena MUN '26
    </span>
  </div>
</div>
    </main>
  );
}