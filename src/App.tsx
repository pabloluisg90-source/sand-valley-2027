import React, { useState, useEffect } from "react";

const SandValleyDashboard = () => {
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
  });

  useEffect(() => {
    const targetDate = new Date("June 17, 2027 00:00:00").getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      setCountdown({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#121A13] text-[#F5F5DC] font-sans flex flex-col relative overflow-hidden">
      {/* Grain Overlay */}
      <div className="pointer-events-none fixed inset-0 z-50 opacity-[0.04] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-[#120E0B] border-b border-[#E5D5B0]/10 px-6 py-4 flex items-center justify-between shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#E5D5B0] flex items-center justify-center rounded-sm">
            <span className="text-[#121A13] text-xl font-bold">SV</span>
          </div>
          <span className="font-serif text-xl tracking-[0.2em] font-bold uppercase hidden md:block">
            Sand Valley 2027
          </span>
        </div>

        <div className="flex items-center gap-8">
          <div className="hidden md:flex items-center gap-6 text-[10px] uppercase tracking-[0.2em] font-bold">
            <a href="https://www.notion.so/pabloluisg90/Sand-Valley-2027-19a5e16c9def807f8bb0fc8880ebb3a3" target="_blank" rel="noopener noreferrer" className="hover:text-[#E5D5B0] transition-colors">The Plan</a>
            <a href="#rotation" className="hover:text-[#E5D5B0] transition-colors">The Tracks</a>
            <a href="#leaderboard" className="hover:text-[#E5D5B0] transition-colors">The Crew</a>
          </div>
          <div className="flex items-center gap-4 border-l border-[#E5D5B0]/20 pl-8">
            <div className="text-right hidden sm:block">
              <p className="text-[10px] text-[#E5D5B0]/60 uppercase tracking-widest leading-none mb-1">Founder Member</p>
              <p className="text-sm font-bold tracking-wide leading-none text-[#E5D5B0]">Pablo Gross</p>
            </div>
            <div className="w-10 h-10 rounded-full border border-[#E5D5B0]/30 overflow-hidden bg-[#2C3E2D]">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Pablo" alt="User profile" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-[1440px] mx-auto w-full p-6 md:p-10 space-y-16">
        
        {/* Hero & Countdown Section */}
        <section className="flex flex-col xl:flex-row gap-12 items-start justify-between">
          <div className="space-y-8 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="inline-block px-4 py-1.5 bg-[#E5D5B0]/10 border border-[#E5D5B0]/30 rounded-full text-[10px] uppercase tracking-[0.4em] text-[#E5D5B0] font-bold">
                Nekoosa, Wisconsin
              </span>
            </div>
            <h1 className="text-6xl md:text-8xl font-serif leading-[0.9] tracking-tighter">
              The Sand <br/>
              <span className="bg-gradient-to-r from-[#F5F5DC] via-[#E5D5B0] to-[#C2B280] bg-clip-text text-transparent italic">is Calling.</span>
            </h1>
            <p className="text-[#E5D5B0]/60 max-w-md text-lg leading-relaxed font-light">
              An immersive retreat into the heart of the Wisconsin dunes. Four world-class courses, pristine pines, and the purest golf experience on the continent.
            </p>
          </div>

          {/* Enhanced Countdown Timer */}
          <div className="w-full xl:w-auto bg-[#1A251C] p-10 md:p-14 rounded-[3rem] border border-[#E5D5B0]/15 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#E5D5B0]/5 rounded-full blur-[80px] -mr-20 -mt-20"></div>
            <p className="text-[10px] uppercase tracking-[0.5em] text-[#E5D5B0]/40 mb-10 text-center xl:text-left font-bold">Journey Begins In</p>
            <div className="flex gap-6 md:gap-12 justify-center xl:justify-start">
              <div className="flex flex-col items-center">
                <span className="text-5xl md:text-8xl font-serif text-[#E5D5B0] tabular-nums">{countdown.days.toLocaleString()}</span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#E5D5B0]/40 mt-3 font-bold">Days</span>
              </div>
              <div className="text-4xl md:text-6xl font-serif text-[#E5D5B0]/20 flex items-center pt-2 leading-none">:</div>
              <div className="flex flex-col items-center">
                <span className="text-5xl md:text-8xl font-serif text-[#E5D5B0] tabular-nums">{String(countdown.hours).padStart(2, '0')}</span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#E5D5B0]/40 mt-3 font-bold">Hours</span>
              </div>
              <div className="text-4xl md:text-6xl font-serif text-[#E5D5B0]/20 flex items-center pt-2 leading-none">:</div>
              <div className="flex flex-col items-center">
                <span className="text-5xl md:text-8xl font-serif text-[#E5D5B0] tabular-nums">{String(countdown.minutes).padStart(2, '0')}</span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#E5D5B0]/40 mt-3 font-bold">Mins</span>
              </div>
            </div>
            <div className="mt-12 pt-10 border-t border-[#E5D5B0]/10">
              <div className="flex justify-between items-center">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#E5D5B0]/60 font-medium">Launch Window: June 18–21, 2027</span>
                <span className="text-xl">📅</span>
              </div>
            </div>
          </div>
        </section>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Card: Itinerary */}
          <DashboardCard id="itinerary" icon="🧭" title="Itinerary" tag="8 Days / 7 Nights" linkText="Full Itinerary" href="https://www.notion.so/pabloluisg90/Sand-Valley-2027-19a5e16c9def807f8bb0fc8880ebb3a3">
            <ul className="space-y-5">
              <li className="flex gap-4 items-center">
                <span className="text-[10px] font-bold text-[#E5D5B0] w-12 border-r border-[#E5D5B0]/20">DAY 01</span>
                <span className="text-sm text-[#E5D5B0]/80">Arrival & Welcome Dinner</span>
              </li>
              <li className="flex gap-4 items-center opacity-60">
                <span className="text-[10px] font-bold text-[#E5D5B0] w-12 border-r border-[#E5D5B0]/20">DAY 02</span>
                <span className="text-sm text-[#E5D5B0]/80">Sand Valley (PM Round)</span>
              </li>
              <li className="flex gap-4 items-center opacity-40">
                <span className="text-[10px] font-bold text-[#E5D5B0] w-12 border-r border-[#E5D5B0]/20">DAY 03</span>
                <span className="text-sm text-[#E5D5B0]/80">Mammoth Dunes Morning</span>
              </li>
            </ul>
          </DashboardCard>

          {/* Card: Courses */}
          <DashboardCard id="rotation" icon="🗺️" title="The Rotation" tag="4 Tracks" linkText="Course Notes" bgImage="https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?auto=format&fit=crop&q=80&w=800" href="https://sandvalley.com/golf">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-sm font-medium">Sand Valley</p>
                <span className="text-[10px] text-[#E5D5B0]/60 uppercase tracking-tighter">Coore & Crenshaw</span>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-sm font-medium">Mammoth Dunes</p>
                <span className="text-[10px] text-[#E5D5B0]/60 uppercase tracking-tighter">David McLay Kidd</span>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-sm font-medium">Sedge Valley</p>
                <span className="text-[10px] text-[#E5D5B0]/60 uppercase tracking-tighter">Tom Doak</span>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-sm font-medium">The Sandbox</p>
                <span className="text-[10px] text-[#E5D5B0]/60 uppercase tracking-tighter">Par 3 Course</span>
              </div>
            </div>
          </DashboardCard>

          {/* Card: Wallet */}
          <DashboardCard icon="💎" title="Trip Ledger" tag="In Good Standing" linkText="Receipts" href="https://www.notion.so/pabloluisg90/Sand-Valley-2027-19a5e16c9def807f8bb0fc8880ebb3a3">
            <p className="text-4xl font-serif bg-gradient-to-r from-[#F5F5DC] to-[#E5D5B0] bg-clip-text text-transparent mb-6 tabular-nums">$14,250.00</p>
            <div className="w-full bg-[#E5D5B0]/10 h-1.5 rounded-full mb-6">
              <div className="bg-[#E5D5B0] h-full rounded-full transition-all duration-1000" style={{ width: '100%' }}></div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-[10px] uppercase tracking-[0.2em] font-bold">
              <div>
                <p className="text-[#E5D5B0]/40 mb-1">Total Fund</p>
                <p className="text-[#F5F5DC]">$14,250</p>
              </div>
              <div className="text-right">
                <p className="text-[#E5D5B0]/40 mb-1">Balance Due</p>
                <p className="text-[#F5F5DC]">$0.00</p>
              </div>
            </div>
          </DashboardCard>

          {/* Card: Standings */}
          <DashboardCard id="leaderboard" icon="📜" title="Leaderboard" tag="Active Match" linkText="Full Rankings" href="https://www.squabbel.com/">
            <div className="space-y-3">
              {[
                { name: "Pablo Gross", hc: "+0.8", rank: "01" },
                { name: "Ana Romero", hc: "12.4", rank: "02" },
                { name: "Jon Gross", hc: "6.2", rank: "03" },
                { name: "Christine Gross", hc: "14.1", rank: "04" },
                { name: "Julia Gross", hc: "18.5", rank: "05" }
              ].map((player) => (
                <div key={player.name} className="flex items-center justify-between border-b border-[#E5D5B0]/10 pb-2.5 group/player">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-serif text-[#E5D5B0]/50">{player.rank}</span>
                    <span className="text-sm group-hover/player:text-[#E5D5B0] transition-colors">{player.name}</span>
                  </div>
                  <span className="text-xs font-bold tabular-nums">{player.hc}</span>
                </div>
              ))}
            </div>
          </DashboardCard>
        </div>

        {/* Secondary Info Section */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-12">
          {/* Weather Widget */}
          <div className="lg:col-span-1 bg-gradient-to-br from-[#1A251C] to-[#121A13] p-12 rounded-[3rem] border border-[#E5D5B0]/10 flex flex-col justify-between shadow-xl">
            <div className="space-y-3">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#E5D5B0]/50 font-bold">On-Site Conditions</p>
              <h4 className="text-3xl font-serif">Nekoosa, WI</h4>
            </div>
            <div className="flex items-center justify-between my-12">
              <div className="flex items-center gap-6">
                <span className="text-6xl">☀️</span>
                <div>
                  <p className="text-5xl font-serif text-[#E5D5B0]">74°F</p>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#E5D5B0]/40 font-bold mt-1.5">Perfectly Clear</p>
                </div>
              </div>
            </div>
            <div className="p-6 bg-[#E5D5B0]/5 rounded-2xl text-[11px] italic text-[#E5D5B0]/70 border border-[#E5D5B0]/10 leading-relaxed font-light">
              "Sand Valley is what happens when you let the land speak for itself."
            </div>
          </div>

          {/* Locker Room Feed */}
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-center justify-between">
              <h4 className="text-2xl font-serif tracking-wide">The Locker Room</h4>
              <a href="#" className="text-[10px] uppercase font-bold text-[#E5D5B0] tracking-[0.3em] hover:opacity-70 transition-opacity">Open Bulletin</a>
            </div>
            <div className="space-y-5">
              <FeedItem icon="🍽️" title="Tacos at Craig's Porch & Dinner at Aldo's." meta="By Pablo • 2h ago" />
              <FeedItem icon="✈️" title="Flight Confirmed: LAS to AUS via Southwest." meta="Travel Desk • 1d ago" />
            </div>
          </div>
        </section>

        {/* Quick Stats / Footer */}
        <footer className="mt-24 border-t border-[#E5D5B0]/10 bg-[#120E0B] py-16 px-6">
          <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="flex gap-20">
              <StatBlock label="Holes of Golf" value="108 Continuous" />
              <StatBlock label="Private Flight" value="ISW Arrival" />
              <StatBlock label="The Spirit" value="Spotted Cow" />
            </div>
            
            <div className="flex flex-col items-center md:items-end gap-5">
              <div className="flex gap-8">
                <span className="text-xl opacity-40 hover:opacity-100 cursor-pointer transition-opacity">📸</span>
                <span className="text-xl opacity-40 hover:opacity-100 cursor-pointer transition-opacity">🐦</span>
                <span className="text-xl opacity-40 hover:opacity-100 cursor-pointer transition-opacity">✉️</span>
              </div>
              <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-[#E5D5B0]/30">EST. SUMMER 2027</p>
            </div>
          </div>
          <div className="max-w-[1440px] mx-auto mt-16 pt-10 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-6">
            <p className="text-[10px] text-[#E5D5B0]/20 uppercase tracking-[0.5em]">Private Event • Sand Valley Golf Resort</p>
            <p className="text-[10px] text-[#E5D5B0]/20">© 2026 Henderson Global Travel & Sand Valley LLC</p>
          </div>
        </footer>
      </main>
    </div>
  );
};

const DashboardCard = ({ icon, title, tag, linkText, children, bgImage, href, id }: { icon: any, title: any, tag: any, linkText: any, children: any, bgImage?: string, href?: string, id?: string }) => (
  <a id={id} href={href || "#"} target={href?.startsWith('http') ? "_blank" : undefined} rel={href?.startsWith('http') ? "noopener noreferrer" : undefined} className="group block relative bg-[#1A251C] p-10 rounded-[2.5rem] border border-[#E5D5B0]/10 overflow-hidden transition-all hover:bg-[#233125] hover:-translate-y-2 hover:shadow-2xl">
    {bgImage && (
      <div className="absolute inset-0 bg-cover bg-center opacity-5 group-hover:opacity-10 transition-opacity duration-700" style={{ backgroundImage: `url('${bgImage}')` }} />
    )}
    <div className="relative z-10 h-full flex flex-col">
      <div className="flex justify-between items-start mb-12">
        <span className="text-3xl filter grayscale group-hover:grayscale-0 transition-all">{icon}</span>
        <span className="text-[9px] text-[#E5D5B0] font-bold uppercase tracking-[0.2em] bg-[#E5D5B0]/10 px-3 py-1 rounded-full border border-[#E5D5B0]/10">
          {tag}
        </span>
      </div>
      <h3 className="text-2xl font-serif mb-8 tracking-tight group-hover:text-[#E5D5B0] transition-colors">{title}</h3>
      <div className="flex-1 min-h-[120px]">{children}</div>
      <div className="mt-12 flex items-center gap-2 text-[#E5D5B0] text-[10px] font-bold uppercase tracking-[0.3em] group-hover:gap-4 transition-all">
        {linkText} <span className="text-lg leading-none">→</span>
      </div>
    </div>
  </a>
);

const FeedItem = ({ icon, title, meta }: { icon: any, title: any, meta: any }) => (
  <div className="flex gap-6 p-7 bg-[#1A251C] rounded-[2rem] border border-[#E5D5B0]/10 items-center hover:bg-[#233125] cursor-pointer transition-colors group">
    <div className="w-14 h-14 bg-[#E5D5B0]/5 rounded-full flex items-center justify-center border border-[#E5D5B0]/5 group-hover:bg-[#E5D5B0]/10 transition-colors">
      <span className="text-2xl">{icon}</span>
    </div>
    <div className="flex-1">
      <p className="text-sm font-medium tracking-tight">{title}</p>
      <p className="text-[10px] uppercase tracking-widest text-[#E5D5B0]/40 mt-1.5 font-bold">{meta}</p>
    </div>
    <span className="text-xl text-[#E5D5B0]/20 group-hover:text-[#E5D5B0]/60 transition-colors">→</span>
  </div>
);

const StatBlock = ({ label, value }: { label: any, value: any }) => (
  <div className="text-center md:text-left">
    <p className="text-[10px] uppercase tracking-[0.4em] text-[#E5D5B0]/30 mb-2.5 font-bold">{label}</p>
    <p className="font-serif text-xl text-[#E5D5B0]">{value}</p>
  </div>
);

export default SandValleyDashboard;
