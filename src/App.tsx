import React, { useState } from 'react';
import { 
  MapPin, 
  Calendar
} from 'lucide-react';
import heroImg from './assets/battlebots_hero.png';

import roboRaceImg from './assets/robo_race.png';
import lineFollowerImg from './assets/line_follower.png';
import rcRacingImg from './assets/rc_racing.png';
import fpvDroneImg from './assets/fpv_drone.png';
import roboHockeyImg from './assets/robo_hockey.png';
import roboWarImg from './assets/robo_war.png';

const categories = [
  {
    id: 'mini',
    title: 'MINI MAKERS',
    desc: 'Where Creativity Meets Logic.',
    accentColor: '#eab308'
  },
  {
    id: 'junior',
    title: 'JUNIOR INNOVATORS',
    desc: 'Engineering & Strategy Fundamentals.',
    accentColor: '#eab308'
  },
  {
    id: 'young',
    title: 'YOUNG ENGINEERS',
    desc: 'Advanced Wireless & Autonomous Control.',
    accentColor: '#eab308'
  },
  {
    id: 'minds',
    title: 'ROBO MINDS',
    desc: 'Elite Professional Sports & Robotics.',
    accentColor: '#eab308'
  }
];

const disciplines = [
  { name: 'Robo Race', img: roboRaceImg },
  { name: 'Line Follower', img: lineFollowerImg },
  { name: 'RC Racing', img: rcRacingImg },
  { name: 'FPV Drone Racing & Aeromodelling', img: fpvDroneImg },
  { name: 'Robo Hockey', img: roboHockeyImg },
  { name: 'Robo War', img: roboWarImg }
];

const leaderboardData = [
  { rank: 1, name: 'Player Name', score: 508754, badgeColor: 'bg-yellow-500 text-black' },
  { rank: 2, name: 'Player Name', score: 22000, themeColor: '#3b82f6' },
  { rank: 3, name: 'Player Name', score: 20030, themeColor: '#3b82f6' },
  { rank: 4, name: 'Player Name', score: 19500, themeColor: '#ec4899' },
  { rank: 5, name: 'Player Name', score: 15060, themeColor: '#ec4899' },
  { rank: 6, name: 'Player Name', score: 13865, themeColor: '#ec4899' },
  { rank: 7, name: 'Player Name', score: 10954, themeColor: '#ec4899' },
  { rank: 8, name: 'Player Name', score: 9057, themeColor: '#ec4899' }
];

const getCategoryIcon = (id: string) => {
  switch(id) {
    case 'mini':
      return (
        <svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="#eab308" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-500 mb-6">
          <circle cx="12" cy="12" r="9" strokeWidth="2.5" />
          <path d="M8 15V9.5a1.5 1.5 0 0 1 3 0V15M13 15V9.5a1.5 1.5 0 0 1 3 0V15" strokeWidth="2.5" />
        </svg>
      );
    case 'junior':
      return (
        <svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="#eab308" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-500 mb-6">
          <path d="M15 14c.8-1 1-2.2 1-3.5A4 4 0 1 0 8 10.5c0 1.3.2 2.5 1 3.5h6z" />
          <path d="M9 18h6M10 21h4" />
          <line x1="12" y1="2" x2="12" y2="4" />
          <line x1="5" y1="6" x2="6.5" y2="7.5" />
          <line x1="2" y1="11" x2="4" y2="11" />
          <line x1="19" y1="6" x2="17.5" y2="7.5" />
          <line x1="22" y1="11" x2="20" y2="11" />
        </svg>
      );
    case 'young':
      return (
        <svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="#eab308" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-500 mb-6">
          <path d="M4 19c0-2.5 2-4 5-4h2.5c1 0 1.5.5 1.5 1.5V19" fill="#151414" strokeWidth="2" />
          <circle cx="10.25" cy="9.5" r="2.75" />
          <path d="M7.5 9a3 3 0 0 1 5.5 0h-5.5z" fill="#eab308" />
          <rect x="9.5" y="5.5" width="1.5" height="1.2" fill="#eab308" />
          <circle cx="17.5" cy="9" r="1.8" />
          <path d="M17.5 6.5v1M17.5 10.5v1M15 9h1M19 9h1M15.8 7.3l.7.7M18.5 10l.7.7M15.8 10.7l.7-.7M18.5 7.3l.7-.7" strokeWidth="1.2" />
          <circle cx="19.5" cy="13.5" r="1.2" />
          <path d="M19.5 11.5v1M19.5 14.5v1M18 13.5h1M20.5 13.5h1" strokeWidth="1.2" />
        </svg>
      );
    case 'minds':
      return (
        <svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="#eab308" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-500 mb-6">
          <path d="M8 20.5A4.5 4.5 0 0 1 3.5 16v-3.5c0-4 3.5-7 8-7 3.5 0 6.5 2.2 7 5.5l.8 1c.5.6.5 1.5 0 2.2l-.8 1c-.3 1.5-1.5 2.8-3.5 3.3V20.5" />
          <path d="M11 9.5h3a1.5 1.5 0 0 1 0 3h-3v-3zM11 12.5h3.5a1.5 1.5 0 0 1 0 3h-3.5v-3z" strokeWidth="1.8" />
          <path d="M12.2 8.5v9M13.8 8.5v9" strokeWidth="1.8" />
        </svg>
      );
    default:
      return null;
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'live' | 'upcoming' | 'past'>('live');
  const [activeFeature, setActiveFeature] = useState<number>(0);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  
  const [enrollForms, setEnrollForms] = useState({
    judge: { name: '', location: '', enroll: '' },
    volunteer: { name: '', location: '', enroll: '' },
    member: { name: '', location: '', enroll: '' }
  });

  const handleFormSubmit = (e: React.FormEvent, formType: 'judge' | 'volunteer' | 'member') => {
    e.preventDefault();
    const data = enrollForms[formType];
    if (data.name && data.location && data.enroll) {
      alert(`Success! Signed up for ${formType.toUpperCase()} under credentials: ${data.name}`);
      setEnrollForms(prev => ({
        ...prev,
        [formType]: { name: '', location: '', enroll: '' }
      }));
    } else {
      alert('Please fill out all fields first!');
    }
  };

  const handleInputChange = (formType: 'judge' | 'volunteer' | 'member', field: string, value: string) => {
    setEnrollForms(prev => ({
      ...prev,
      [formType]: {
        ...prev[formType],
        [field]: value
      }
    }));
  };

  const features = [
    {
      num: '1.',
      title: 'STRUCTURED EVENTS',
      desc: '"From one-off events to a year-round competitive season."',
      color: 'text-[#FF2B49]',
      glowColor: 'shadow-[#FF2B49]/20'
    },
    {
      num: '2.',
      title: 'DIGITAL IDENTITY',
      desc: '"Your professional robotics legacy, tracked and verified."',
      color: 'text-blue-400',
      glowColor: 'shadow-blue-500/20'
    },
    {
      num: '3.',
      title: 'NATIONAL RANKING',
      desc: '"Benchmark your skills against the best engineers in India."',
      color: 'text-yellow-400',
      glowColor: 'shadow-yellow-500/20'
    },
    {
      num: '4.',
      title: 'CAREER PATHWAY',
      desc: '"Turning arena victories into real-world industry opportunities."',
      color: 'text-emerald-400',
      glowColor: 'shadow-emerald-500/20'
    }
  ];

  return (
    <div className="bg-[#1A1919] min-h-screen text-white font-sans overflow-x-hidden selection:bg-[#FF2B49] selection:text-white">
      
      
      <header className="sticky top-0 z-50 bg-[#1A1919]/90 backdrop-blur-md border-b border-white/5 py-4 px-6 md:px-12 flex justify-between items-center max-w-[1440px] mx-auto">
        
        
        <div 
          className="flex items-center gap-2.5 select-none cursor-pointer origin-center"
          style={{ transform: 'skewX(-12deg)' }}
        >
          
          <div className="flex items-center text-yellow-500 mr-1.5">
            <svg viewBox="0 0 20 20" width="22" height="22" fill="currentColor">
              
              <path d="M2 3l6 4.5-6 4.5V3zm0 9.5l6 4.5-6 4.5v-9z" />
              
              <rect x="12" y="2" width="2.5" height="16" />
            </svg>
          </div>

          <div className="relative flex flex-col pt-1 pb-1">
            <div className="flex items-center gap-0.5 text-2xl font-black font-inter tracking-wide leading-none select-none">
              <span className="text-blue-500">B</span>
              
              
              <span className="inline-block px-0.5">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" className="text-blue-500">
                  <path d="M12 1a2 2 0 0 1 2 2v1.17c.76.16 1.48.45 2.15.86l.83-.83a2 2 0 0 1 2.83 0l1.41 1.41a2 2 0 0 1 0 2.83l-.83.83c.41.67.7 1.39.86 2.15H21a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-1.17c-.16.76-.45 1.48-.86 2.15l.83.83a2 2 0 0 1 0 2.83l-1.41 1.41a2 2 0 0 1-2.83 0l-.83-.83c-.67-.41-1.39-.7-2.15-.86V21a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-1.17c-.76-.16-1.48-.45-2.15-.86l-.83.83a2 2 0 0 1-2.83 0L1.93 17.4a2 2 0 0 1 0-2.83l.83-.83c-.41-.67-.7-1.39-.86-2.15H3a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h1.17c.16-.76.45-1.48.86-2.15l-.83-.83a2 2 0 0 1 0-2.83l1.41-1.41a2 2 0 0 1 2.83 0l.83.83c.67-.41 1.39-.7 2.15-.86V3a2 2 0 0 1 2-2h2zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />
                </svg>
              </span>

              <span className="text-[#FF2B49]">TLEAGUE</span>
            </div>

            
            <div className="absolute bottom-[-4.5px] left-0 right-0 h-[2.5px] flex">
              <div className="w-[32%] bg-blue-500"></div>
              <div className="w-[68%] bg-[#FF2B49]"></div>
            </div>
          </div>

          
          <div className="flex items-center text-yellow-500 ml-1.5">
            <svg viewBox="0 0 20 20" width="22" height="22" fill="currentColor">
              
              <rect x="5.5" y="2" width="2.5" height="16" />
              
              <path d="M18 3l-6 4.5 6 4.5V3zm0 9.5l-6 4.5 6 4.5v-9z" />
            </svg>
          </div>
        </div>

        
        <nav className="hidden md:flex gap-8 items-center text-sm font-semibold tracking-wide">
          <a href="#events" className="text-white relative py-1 hover:text-[#FF2B49] transition-colors after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#FF2B49]">Events</a>
          <a href="#categories" className="text-white/60 hover:text-white transition-colors">Programs</a>
          <a href="#journey" className="text-white/60 hover:text-white transition-colors">Community</a>
          <a href="#leaderboard" className="text-white/60 hover:text-white transition-colors">Ranks</a>
        </nav>

        
        <div className="flex gap-4 items-center">
          <button className="text-sm font-bold text-white hover:text-white/80 transition-colors uppercase tracking-wider py-1.5 px-5 border border-white/10 rounded">
            Login
          </button>
          <button className="bg-[#FF2B49] hover:bg-[#e0203d] text-white text-xs font-black uppercase py-2.5 px-6 rounded border border-transparent shadow-lg shadow-rose-900/35 transition-all">
            Register Now
          </button>
        </div>
      </header>

      
      <section 
        className="relative min-h-[580px] flex items-center max-w-[1440px] mx-auto px-6 md:px-12 py-16 md:py-24 overflow-hidden border-b border-white/5"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(26, 25, 25, 1) 38%, rgba(26, 25, 25, 0.9) 52%, rgba(26, 25, 25, 0.3) 100%), url(${heroImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'right center'
        }}
      >
        <div className="relative z-10 flex flex-col gap-6 max-w-xl text-left">
          
          
          <div className="w-fit bg-black/60 backdrop-blur-sm border border-white/10 rounded-full py-1.5 px-4 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-[#FF2B49] animate-pulse"></span>
            <span>LIVE : Episode 14 - Bengaluru Regionals</span>
            <span className="text-[#FF2B49] font-black ml-1 select-none">WATCH LIVE</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-black font-inter tracking-tight leading-tight text-white uppercase">
            INDIA'S ULTIMATE <br />
            <span className="text-[#FF2B49]">ROBOTICS ARENA</span>
          </h1>
          
          <p className="text-[#ffffff8c] text-lg font-roboto font-normal leading-relaxed">
            Build.Compete.Rank.The National Ecosystem for Robotics Arena
          </p>

          <div className="flex flex-wrap gap-4 mt-2">
            <button className="bg-[#FF2B49] hover:bg-[#e0203d] text-white font-extrabold uppercase py-3 px-8 rounded text-sm transition-all shadow-lg shadow-rose-950/40">
              Create Account
            </button>
            <a href="#events" className="border border-white/20 hover:border-white hover:bg-white/5 text-white font-extrabold uppercase py-3 px-8 rounded text-sm transition-all text-center">
              Explore Events
            </a>
          </div>
        </div>
      </section>

      
      <section id="events" className="bg-[#151414] py-20 border-t border-white/5 max-w-[1440px] mx-auto">
        <div className="px-6 md:px-12">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <div>
              <h2 className="text-3xl font-black font-inter tracking-tight uppercase">Competitions & Events</h2>
              <div className="h-1 w-20 bg-[#FF2B49] mt-2"></div>
            </div>
            
            
            <div className="bg-[#1A1919] border border-white/5 p-1 rounded-lg flex">
              <button 
                onClick={() => setActiveTab('live')}
                className={`py-2 px-6 rounded-md text-xs font-bold uppercase transition-all ${activeTab === 'live' ? 'bg-[#FF2B49] text-white shadow' : 'text-white/60 hover:text-white'}`}
              >
                Live Now
              </button>
              <button 
                onClick={() => setActiveTab('upcoming')}
                className={`py-2 px-6 rounded-md text-xs font-bold uppercase transition-all ${activeTab === 'upcoming' ? 'bg-[#FF2B49] text-white shadow' : 'text-white/60 hover:text-white'}`}
              >
                Upcoming
              </button>
              <button 
                onClick={() => setActiveTab('past')}
                className={`py-2 px-6 rounded-md text-xs font-bold uppercase transition-all ${activeTab === 'past' ? 'bg-[#FF2B49] text-white shadow' : 'text-white/60 hover:text-white'}`}
              >
                Past Results
              </button>
            </div>
          </div>

          
          {activeTab === 'live' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1 bg-[#1A1919] border border-white/5 p-6 rounded-2xl flex flex-col justify-between">
                <div>
                  <span className="bg-emerald-500/10 text-emerald-400 text-[10px] font-bold uppercase tracking-wider py-1 px-3 rounded-full border border-emerald-500/20">
                    Live Now
                  </span>
                  <h3 className="text-xl font-bold mt-4">Bengaluru Regionals</h3>
                  <p className="text-[#ffffff8c] text-sm mt-2">
                    Heavy Weight Division Quarter Finals. The battle of autonomous weaponized rigs.
                  </p>
                </div>
                <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center">
                  <div>
                    <p className="text-[10px] uppercase text-white/40 tracking-wider">Current Match</p>
                    <p className="font-semibold text-sm mt-0.5 text-yellow-400">Team Alpha vs Cyber Hawks</p>
                  </div>
                  <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-[10px] uppercase py-2 px-4 rounded tracking-wider transition-colors">
                    Watch Live
                  </button>
                </div>
              </div>

              
              <div className="lg:col-span-2 bg-[#1A1919] border border-white/5 p-6 rounded-2xl overflow-x-auto">
                <h4 className="text-xs font-bold uppercase tracking-wider text-white/40 mb-6">Tournament Bracket</h4>
                
                <div className="min-w-[500px] flex items-center justify-between py-4">
                  
                  <div className="flex flex-col gap-8">
                    <div className="bg-[#151414] border border-white/5 p-3 rounded-lg w-40 text-xs">
                      <div className="flex justify-between font-semibold pb-1 border-b border-white/5">
                        <span>Team Alpha</span>
                        <span className="text-[#FF2B49]">3</span>
                      </div>
                      <div className="flex justify-between text-white/55 pt-1">
                        <span>Mech Hunters</span>
                        <span>1</span>
                      </div>
                    </div>
                    <div className="bg-[#151414] border border-white/5 p-3 rounded-lg w-40 text-xs">
                      <div className="flex justify-between font-semibold pb-1 border-b border-white/5">
                        <span>Cyber Hawks</span>
                        <span className="text-[#FF2B49]">3</span>
                      </div>
                      <div className="flex justify-between text-[#ffffff8c] pt-1">
                        <span>Titan Robots</span>
                        <span>0</span>
                      </div>
                    </div>
                  </div>

                  
                  <div className="flex-1 flex flex-col justify-around h-full border-r border-white/10 mx-4">
                    <div className="h-[2px] bg-white/10 w-full"></div>
                  </div>

                  
                  <div className="flex flex-col gap-12">
                    <div className="bg-[#151414] border border-white/10 p-3 rounded-lg w-40 text-xs shadow-lg shadow-rose-950/10">
                      <span className="text-[9px] uppercase text-[#FF2B49] font-bold block mb-1">Ongoing</span>
                      <div className="flex justify-between font-semibold pb-1 border-b border-white/5">
                        <span>Team Alpha</span>
                        <span className="text-yellow-400">1</span>
                      </div>
                      <div className="flex justify-between font-semibold pt-1">
                        <span>Cyber Hawks</span>
                        <span className="text-yellow-400">2</span>
                      </div>
                    </div>
                  </div>

                  
                  <div className="flex-1 flex flex-col justify-around h-full border-r border-white/10 mx-4">
                    <div className="h-[2px] bg-white/10 w-full"></div>
                  </div>

                  
                  <div className="bg-[#151414] border border-white/5 p-3 rounded-lg w-40 text-xs text-center border-dashed border-[#FF2B49]/40">
                    <p className="text-[9px] uppercase text-white/40 tracking-wider mb-2">Grand Finale</p>
                    <p className="font-bold text-[#FF2B49] uppercase tracking-wider text-xs">TBD</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          
          {activeTab === 'upcoming' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-[#1A1919] border border-white/5 p-6 rounded-2xl">
                <div className="flex justify-between items-start">
                  <div className="bg-yellow-500/10 text-yellow-400 text-[10px] font-bold uppercase tracking-wider py-1 px-3 rounded-full border border-yellow-500/20">
                    Light Weight
                  </div>
                  <span className="text-white/40 text-xs flex items-center gap-1">
                    <Calendar size={12} />
                    11/11/25
                  </span>
                </div>
                <h3 className="text-xl font-bold mt-4">Event in Mumbai</h3>
                <p className="text-[#ffffff8c] text-sm mt-2">
                  Standard structural combat rules apply. 15kg limit.
                </p>
                <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center">
                  <span className="text-white/40 text-xs flex items-center gap-1">
                    <MapPin size={12} />
                    BKC Exhibition Ground
                  </span>
                  <button className="bg-[#FF2B49] hover:bg-[#e0203d] text-white text-[10px] font-bold uppercase py-2 px-5 rounded tracking-wider transition-all">
                    Register
                  </button>
                </div>
              </div>

              <div className="bg-[#1A1919] border border-white/5 p-6 rounded-2xl">
                <div className="flex justify-between items-start">
                  <div className="bg-rose-500/10 text-[#FF2B49] text-[10px] font-bold uppercase tracking-wider py-1 px-3 rounded-full border border-rose-500/20">
                    Heavy Weight
                  </div>
                  <span className="text-white/40 text-xs flex items-center gap-1">
                    <Calendar size={12} />
                    11/11/25
                  </span>
                </div>
                <h3 className="text-xl font-bold mt-4">Event in Delhi</h3>
                <p className="text-[#ffffff8c] text-sm mt-2">
                  Open weight battle arena tournament. Spinner weapons allowed.
                </p>
                <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center">
                  <span className="text-white/40 text-xs flex items-center gap-1">
                    <MapPin size={12} />
                    Pragati Maidan
                  </span>
                  <button className="bg-[#FF2B49] hover:bg-[#e0203d] text-white text-[10px] font-bold uppercase py-2 px-5 rounded tracking-wider transition-all">
                    Register
                  </button>
                </div>
              </div>
            </div>
          )}

          
          {activeTab === 'past' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-[#1A1919] border border-white/5 p-6 rounded-2xl flex justify-between items-center">
                <div>
                  <span className="text-white/40 text-xs">Completed Match</span>
                  <h3 className="text-lg font-bold mt-1">Pune Regionals 2026</h3>
                  <p className="text-xs text-[#ffffff8c] mt-1">Winner: Mech Hunters (Heavy Weight)</p>
                </div>
                <button className="border border-white/20 hover:bg-white/5 text-white text-[10px] font-bold uppercase py-2 px-5 rounded tracking-wider transition-all">
                  View Results
                </button>
              </div>

              <div className="bg-[#1A1919] border border-white/5 p-6 rounded-2xl flex justify-between items-center">
                <div>
                  <span className="text-white/40 text-xs">Completed Match</span>
                  <h3 className="text-lg font-bold mt-1">Hyderabad Regionals 2026</h3>
                  <p className="text-xs text-[#ffffff8c] mt-1">Winner: Team Alpha (Light Weight)</p>
                </div>
                <button className="border border-white/20 hover:bg-white/5 text-white text-[10px] font-bold uppercase py-2 px-5 rounded tracking-wider transition-all">
                  View Results
                </button>
              </div>
            </div>
          )}

        </div>
      </section>

      
      <section id="journey" className="py-20 max-w-[1440px] mx-auto px-6 md:px-12 bg-black/10">
        <div className="text-center mb-16">
          <span className="text-[#FF2B49] text-xs font-black uppercase tracking-widest block mb-2">User Journey</span>
          <h2 className="text-3xl md:text-4xl font-black font-inter uppercase text-white tracking-tight">Your Path To The League</h2>
          <p className="text-[#ffffff55] text-xs font-roboto mt-2 font-normal">Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-0 relative">
          
          
          <div className="hidden md:block absolute top-[48px] left-[12.5%] right-[12.5%] h-[3px] bg-blue-600 z-0"></div>

          
          <div className="relative z-10 flex flex-col items-center text-center group">
            
            <div className="w-24 h-24 rounded-full bg-[#151414] border-4 border-[#2c2b2b] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <div className="w-[76px] h-[76px] rounded-full border-[3px] border-blue-600 flex items-center justify-center">
                
                <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                  
                  <line x1="17.5" y1="17.5" x2="6.5" y2="6.5" stroke="currentColor" strokeWidth="2.5" />
                  <line x1="5.5" y1="5.5" x2="7.5" y2="7.5" stroke="currentColor" strokeWidth="3" />
                  
                  <path d="M15 15l4 4a1.5 1.5 0 0 0 2-2l-4-4" stroke="currentColor" strokeWidth="2.2" fill="none" />
                  
                  <line x1="7.5" y1="16.5" x2="14.5" y2="9.5" stroke="currentColor" strokeWidth="3.2" />
                  
                  <circle cx="16.5" cy="7.5" r="3" stroke="currentColor" strokeWidth="2.5" fill="#151414" />
                  <path d="M15 6l3 3" stroke="#151414" strokeWidth="3" />
                  
                  <circle cx="6.5" cy="17.5" r="1.8" stroke="currentColor" strokeWidth="2.2" fill="#151414" />
                </svg>
              </div>
            </div>
            
            <div className="w-[1.5px] h-6 bg-white/20 my-2"></div>
            
            <span className="text-[#FF2B49] text-[11px] font-black uppercase tracking-wider">Step 1</span>
            <h3 className="text-sm font-extrabold uppercase mt-1 tracking-wide text-white leading-tight">
              Build Your <br /> Team
            </h3>
          </div>

          
          <div className="relative z-10 flex flex-col items-center text-center group">
            
            <div className="w-24 h-24 rounded-full bg-[#151414] border-4 border-[#2c2b2b] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <div className="w-[76px] h-[76px] rounded-full border-[3px] border-blue-600 flex items-center justify-center">
                
                <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                  
                  <path d="M3 21h18" strokeWidth="2.5" />
                  <path d="M5 18h14" />
                  
                  <path d="M5 18V8.5" strokeWidth="1.8" />
                  <path d="M4.5 8.5h1" />
                  <path d="M5 8.5l0.5-2h-1z" fill="currentColor" />
                  
                  <path d="M19 18V8.5" strokeWidth="1.8" />
                  <path d="M18.5 8.5h1" />
                  <path d="M19 8.5l0.5-2h-1z" fill="currentColor" />
                  
                  <path d="M12 7.5c-2.5 0-3.2 2-3.2 3.5V18h6.4v-7c0-1.5-.7-3.5-3.2-3.5z" strokeWidth="2" fill="#151414" />
                  <path d="M12 4.5v3" />
                  
                  <path d="M7.2 11.5c-1.5 0-1.8 1.2-1.8 2V18h3.6v-4.5c0-.8-.3-2-1.8-2z" strokeWidth="1.8" fill="#151414" />
                  
                  <path d="M16.8 11.5c-1.5 0-1.8 1.2-1.8 2V18h3.6v-4.5c0-.8-.3-2-1.8-2z" strokeWidth="1.8" fill="#151414" />
                  
                  <path d="M10.5 18v-2.5a1.5 1.5 0 0 1 3 0V18" strokeWidth="1.8" fill="#151414" />
                </svg>
              </div>
            </div>
            
            <div className="w-[1.5px] h-6 bg-white/20 my-2"></div>
            
            <span className="text-[#FF2B49] text-[11px] font-black uppercase tracking-wider">Step 2</span>
            <h3 className="text-sm font-extrabold uppercase mt-1 tracking-wide text-white leading-tight">
              Compete Across <br /> India
            </h3>
          </div>

          
          <div className="relative z-10 flex flex-col items-center text-center group">
            
            <div className="w-24 h-24 rounded-full bg-[#151414] border-4 border-[#2c2b2b] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <div className="w-[76px] h-[76px] rounded-full border-[3px] border-blue-600 flex items-center justify-center">
                
                <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                  
                  <path d="M3 20h18" strokeWidth="2.5" />
                  
                  <path d="M5 20v-5h4v5" />
                  
                  <path d="M9 20v-9h6v9" />
                  
                  <path d="M15 20v-6h4v5" />
                  
                  <path d="M12 4.5l1.1 2.2 2.4 0.3-1.8 1.7 0.4 2.4-2.1-1.1-2.1 1.1 0.4-2.4-1.8-1.7 2.4-0.3z" fill="none" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </div>
            </div>
            
            <div className="w-[1.5px] h-6 bg-white/20 my-2"></div>
            
            <span className="text-[#FF2B49] text-[11px] font-black uppercase tracking-wider">Step 3</span>
            <h3 className="text-sm font-extrabold uppercase mt-1 tracking-wide text-white leading-tight">
              Earn National <br /> Ranking & Value
            </h3>
          </div>

          
          <div className="relative z-10 flex flex-col items-center text-center group">
            
            <div className="w-24 h-24 rounded-full bg-[#151414] border-4 border-[#2c2b2b] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <div className="w-[76px] h-[76px] rounded-full border-[3px] border-blue-600 flex items-center justify-center">
                
                <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                  
                  <circle cx="7" cy="11.5" r="2" strokeWidth="1.8" />
                  <path d="M3 18c0-1.8 1.5-2.8 3.5-3" strokeWidth="1.8" />
                  
                  <circle cx="17" cy="11.5" r="2" strokeWidth="1.8" />
                  <path d="M17.5 15c2 .2 3.5 1.2 3.5 3" strokeWidth="1.8" />
                  
                  <circle cx="12" cy="9.5" r="3.2" fill="#151414" stroke="currentColor" strokeWidth="2.2" />
                  <path d="M7 18c0-2.5 2-4 5-4s5 1.5 5 4" fill="#151414" stroke="currentColor" strokeWidth="2.2" />
                </svg>
              </div>
            </div>
            
            <div className="w-[1.5px] h-6 bg-white/20 my-2"></div>
            
            <span className="text-[#FF2B49] text-[11px] font-black uppercase tracking-wider">Step 4</span>
            <h3 className="text-sm font-extrabold uppercase mt-1 tracking-wide text-white leading-tight">
              Join The <br /> League
            </h3>
          </div>

        </div>
      </section>

      
      <section className="bg-[#151414] py-20 border-t border-b border-white/5 max-w-[1440px] mx-auto">
        <div className="px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          <div className="flex flex-col justify-center">
            <span className="text-[#FF2B49] text-xs font-black uppercase tracking-widest">Introduction</span>
            <h2 className="text-4xl font-black font-inter uppercase mt-2 leading-tight">What is Botleague?</h2>
            <div className="h-1 w-20 bg-[#FF2B49] mt-3 mb-8"></div>
            
            <div className="flex flex-col gap-6">
              {features.map((feat, idx) => (
                <div 
                  key={idx}
                  onClick={() => setActiveFeature(idx)}
                  className={`cursor-pointer p-4 rounded-xl border transition-all duration-300 ${activeFeature === idx ? 'bg-[#1A1919] border-white/10 shadow-lg' : 'border-transparent hover:bg-[#1A1919]/50'}`}
                >
                  <div className="flex gap-3 items-center">
                    <span className={`font-black text-lg ${feat.color}`}>{feat.num}</span>
                    <h3 className="text-md font-bold uppercase tracking-wider text-white">{feat.title}</h3>
                  </div>
                  <p className="text-[#ffffff8c] text-xs mt-1.5 ml-6 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          
          <div className="flex items-center justify-center">
            <div className={`w-full max-w-md bg-[#1A1919] border border-white/5 p-8 rounded-3xl shadow-2xl relative overflow-hidden transition-all duration-500 ${features[activeFeature].glowColor} border-dashed`}>
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-xl"></div>
              
              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
                <span className="text-[10px] uppercase font-bold text-white/40 tracking-widest">System Preview</span>
                <span className="text-[10px] bg-blue-500/10 text-blue-400 font-bold uppercase py-0.5 px-2 rounded-full border border-blue-500/20">
                  Online
                </span>
              </div>

              {activeFeature === 0 && (
                <div className="flex flex-col gap-4 animate-fadeIn">
                  <span className="text-4xl">📅</span>
                  <h4 className="text-md font-bold text-white uppercase tracking-wider">Tournament Schedules</h4>
                  <p className="text-[#ffffff8c] text-xs leading-relaxed">
                    Access local, regional, and national brackets. Track points, match logs, and division classifications inside a single unified dashboard.
                  </p>
                  <div className="flex gap-2 mt-2">
                    <span className="h-1.5 w-8 rounded-full bg-[#FF2B49]"></span>
                    <span className="h-1.5 w-3 rounded-full bg-white/20"></span>
                    <span className="h-1.5 w-3 rounded-full bg-white/20"></span>
                  </div>
                </div>
              )}

              {activeFeature === 1 && (
                <div className="flex flex-col gap-4 animate-fadeIn">
                  <span className="text-4xl">🆔</span>
                  <h4 className="text-md font-bold text-white uppercase tracking-wider">Verifiable Credentials</h4>
                  <p className="text-[#ffffff8c] text-xs leading-relaxed">
                    Generate an official digital card containing your build statistics, pilot records, win-loss ratio, and technical qualifications recognized globally.
                  </p>
                  <div className="flex gap-2 mt-2">
                    <span className="h-1.5 w-3 rounded-full bg-white/20"></span>
                    <span className="h-1.5 w-8 rounded-full bg-blue-400"></span>
                    <span className="h-1.5 w-3 rounded-full bg-white/20"></span>
                  </div>
                </div>
              )}

              {activeFeature === 2 && (
                <div className="flex flex-col gap-4 animate-fadeIn">
                  <span className="text-4xl">🏆</span>
                  <h4 className="text-md font-bold text-white uppercase tracking-wider">Leaderboard Placement</h4>
                  <p className="text-[#ffffff8c] text-xs leading-relaxed">
                    Compare performance metrics with competitors nationwide. Points are dynamically calculated based on opponent rank, victory type, and pilot accuracy.
                  </p>
                  <div className="flex gap-2 mt-2">
                    <span className="h-1.5 w-3 rounded-full bg-white/20"></span>
                    <span className="h-1.5 w-3 rounded-full bg-white/20"></span>
                    <span className="h-1.5 w-8 rounded-full bg-yellow-400"></span>
                  </div>
                </div>
              )}

              {activeFeature === 3 && (
                <div className="flex flex-col gap-4 animate-fadeIn">
                  <span className="text-4xl">💼</span>
                  <h4 className="text-md font-bold text-white uppercase tracking-wider">Placement Portal</h4>
                  <p className="text-[#ffffff8c] text-xs leading-relaxed">
                    Connect directly with sponsor companies, research labs, and academic institutions seeking skilled builders, drone pilots, and software engineers.
                  </p>
                  <div className="flex gap-2 mt-2">
                    <span className="h-1.5 w-8 rounded-full bg-emerald-400"></span>
                    <span className="h-1.5 w-3 rounded-full bg-white/20"></span>
                    <span className="h-1.5 w-3 rounded-full bg-white/20"></span>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      </section>

      <section id="categories" className="py-20 max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="mb-12">
          <h2 className="text-3xl font-black font-inter uppercase text-white tracking-wider">Categories</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((c) => (
            <div 
              key={c.id} 
              onMouseEnter={() => setHoveredCategory(c.id)}
              onMouseLeave={() => setHoveredCategory(null)}
              className="bg-[#1E1D1D] border-2 rounded-2xl p-8 flex flex-col justify-between min-h-[320px] transition-all duration-300 cursor-pointer group hover:-translate-y-1"
              style={{ 
                borderColor: (hoveredCategory === c.id || (!hoveredCategory && c.id === 'mini')) ? '#eab308' : '#2c2b2b',
                boxShadow: (hoveredCategory === c.id || (!hoveredCategory && c.id === 'mini')) ? '0 4px 20px -2px rgba(234, 179, 8, 0.08)' : 'none'
              }}
            >
              <div>
                
                <div className="flex justify-start">
                  {getCategoryIcon(c.id)}
                </div>
                <h3 className="text-xl font-extrabold uppercase mt-4 tracking-wide text-white font-inter">{c.title}</h3>
                <p className="text-[#ffffff80] text-sm mt-3 font-normal leading-relaxed font-roboto">{c.desc}</p>
              </div>
              <span className="text-xs font-bold uppercase tracking-wider mt-8 text-[#FF2B49] group-hover:underline transition-colors block">
                Learn More &rarr;
              </span>
            </div>
          ))}
        </div>
      </section>

      
      <section className="bg-[#151414] py-20 border-t border-b border-white/5 max-w-[1440px] mx-auto">
        <div className="px-6 md:px-12">
          
          <div className="mb-12 text-left">
            <span className="text-[#FF2B49] text-xs font-black uppercase tracking-widest block mb-2">Sports</span>
            <h2 className="text-3xl font-black font-inter uppercase text-white tracking-tight leading-tight">Competition Disciplines</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {disciplines.map((d, i) => (
              <div 
                key={i} 
                className="bg-[#1A1919] border border-white/5 rounded-[20px] overflow-hidden shadow-lg relative h-[240px] group hover:border-[#FF2B49]/35 transition-all cursor-pointer"
              >
                
                <img 
                  src={d.img} 
                  alt={d.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex items-end justify-center p-5">
                  <h3 className="text-sm font-extrabold uppercase tracking-wide text-white text-center font-inter leading-snug drop-shadow-md">
                    {d.name.includes('&') ? (
                      <>
                        {d.name.split('&')[0]} &amp; <br /> {d.name.split('&')[1]}
                      </>
                    ) : d.name}
                  </h3>
                </div>
              </div>
            ))}

            
            <div className="hidden lg:block lg:col-span-2 bg-[#0c0c0c] border border-white/5 rounded-[20px] relative overflow-hidden h-[240px] p-6 shadow-inner">
              
              <svg viewBox="0 0 500 240" className="absolute inset-0 w-full h-full pointer-events-none" fill="none">
                
                <g stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1.2">
                  <path d="M10 30h40l20 20h80l15-15h60M490 30h-40l-20 20h-80l-15-15h-60" />
                  <path d="M10 210h60l30-30h100l15 15h90M490 210h-60l-30-30h-100l-15 15h-90" />
                  <path d="M150 10v40l-20 20v60M350 10v40l20 20v60" />
                </g>
                
                <g stroke="rgba(255, 255, 255, 0.18)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  
                  <path d="M 20 60 H 90 L 120 90 H 210 L 225 75 H 240" />
                  <path d="M 20 75 H 85 L 115 105 H 200 L 215 90" />
                  <path d="M 20 90 H 80 L 110 120 H 180" />
                  
                  
                  <path d="M 20 180 H 100 L 130 150 H 220 L 235 165 H 245" />
                  <path d="M 20 165 H 95 L 125 135 H 200" />
                  <path d="M 20 150 H 90 L 120 120 M 120 120 H 150" />
                  
                  
                  <path d="M 480 60 H 410 L 380 90 H 290 L 275 75 H 260" />
                  <path d="M 480 75 H 415 L 385 105 H 300 L 285 90" />
                  <path d="M 480 90 H 420 L 390 120 H 320" />
                  
                  
                  <path d="M 480 180 H 400 L 370 150 H 280 L 265 165 H 255" />
                  <path d="M 480 165 H 405 L 375 135 H 300" />
                  <path d="M 480 150 H 410 L 380 120 M 380 120 H 350" />

                  
                  <path d="M 170 30 L 170 70 L 185 85" />
                  <path d="M 330 30 L 330 70 L 315 85" />
                </g>
                
                
                <g fill="rgba(255, 255, 255, 0.45)" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1">
                  <circle cx="240" cy="75" r="2.5" />
                  <circle cx="215" cy="90" r="2.5" />
                  <circle cx="180" cy="120" r="2.5" />
                  <circle cx="245" cy="165" r="2.5" />
                  <circle cx="200" cy="135" r="2.5" />
                  <circle cx="150" cy="120" r="2.5" />
                  
                  <circle cx="260" cy="75" r="2.5" />
                  <circle cx="285" cy="90" r="2.5" />
                  <circle cx="320" cy="120" r="2.5" />
                  <circle cx="255" cy="165" r="2.5" />
                  <circle cx="300" cy="135" r="2.5" />
                  <circle cx="350" cy="120" r="2.5" />

                  <circle cx="185" cy="85" r="2" />
                  <circle cx="315" cy="85" r="2" />
                  
                  
                  <circle cx="210" cy="50" r="2.2" fill="rgba(255,255,255,0.15)" />
                  <circle cx="290" cy="50" r="2.2" fill="rgba(255,255,255,0.15)" />
                  <circle cx="130" cy="195" r="2.2" fill="rgba(255,255,255,0.15)" />
                  <circle cx="370" cy="195" r="2.2" fill="rgba(255,255,255,0.15)" />
                </g>
              </svg>
            </div>
          </div>

        </div>
      </section>

      
      <section id="leaderboard" className="py-20 max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        
        <div className="flex flex-col gap-10">
          <div>
            <span className="text-[#FF2B49] text-xs font-black uppercase tracking-widest block mb-2">Why Register ?</span>
            <h2 className="text-3xl md:text-4xl font-black font-inter uppercase text-white tracking-tight leading-tight">The League Advantage</h2>
          </div>

          <div className="flex flex-col gap-8">
            
            <div className="flex gap-5 items-start">
              <div className="flex-shrink-0 mt-1">
                <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="#FF2B49" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#FF2B49]">
                  <circle cx="12" cy="14" r="5" fill="#FF2B49" fillOpacity="0.2" />
                  <path d="M8.2 9L6 2h12l-2.2 7" />
                </svg>
              </div>
              <div>
                <h3 className="text-md font-bold uppercase tracking-wider text-white">National Recognition</h3>
                <p className="text-[#ffffff8c] text-xs mt-1.5 leading-relaxed font-roboto">
                  "Benchmark your skills on India's official robotics leaderboard."
                </p>
              </div>
            </div>

            
            <div className="flex gap-5 items-start">
              <div className="flex-shrink-0 mt-1">
                <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="#FF2B49" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#FF2B49]">
                  <path d="M14.5 2.5L21.5 9.5M11.5 5.5l5 5M7 16l-4.5 4.5M8.5 11l4.5 4.5M2 22h8" />
                  <rect x="7.5" y="4" width="9" height="5" transform="rotate(45 12 6.5)" fill="#FF2B49" fillOpacity="0.2" />
                </svg>
              </div>
              <div>
                <h3 className="text-md font-bold uppercase tracking-wider text-white">Fair Judging</h3>
                <p className="text-[#ffffff8c] text-xs mt-1.5 leading-relaxed font-roboto">
                  "Compete with confidence under standardized, expert-led evaluation."
                </p>
              </div>
            </div>

            
            <div className="flex gap-5 items-start">
              <div className="flex-shrink-0 mt-1">
                <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="#FF2B49" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#FF2B49]">
                  <rect x="3" y="7" width="18" height="13" rx="2" fill="#FF2B49" fillOpacity="0.2" />
                  <path d="M16 7V4a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3M3 12h18" />
                </svg>
              </div>
              <div>
                <h3 className="text-md font-bold uppercase tracking-wider text-white">Career Ops</h3>
                <p className="text-[#ffffff8c] text-xs mt-1.5 leading-relaxed font-roboto">
                  "Bridge the gap between arena victories and top-tier tech placements."
                </p>
              </div>
            </div>

            
            <div className="flex gap-5 items-start">
              <div className="flex-shrink-0 mt-1">
                <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="#FF2B49" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#FF2B49]">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" fill="#FF2B49" fillOpacity="0.2" />
                </svg>
              </div>
              <div>
                <h3 className="text-md font-bold uppercase tracking-wider text-white">High - Energy Eco</h3>
                <p className="text-[#ffffff8c] text-xs mt-1.5 leading-relaxed font-roboto">
                  "Join a nationwide community of elite innovators and robotics athletes."
                </p>
              </div>
            </div>
          </div>
        </div>

        
        <div className="relative flex justify-center items-center w-full">
          <div className="bg-[#0C0F12] border border-blue-900/40 rounded-[28px] p-6 shadow-2xl relative overflow-hidden flex flex-col items-stretch z-10 w-full max-w-[390px] mx-auto min-h-[580px]">
            
            <svg className="absolute inset-0 w-full h-full opacity-35 pointer-events-none z-0" fill="none" viewBox="0 0 400 700">
              <path d="M 20 60 L 90 130 L 90 220 M 380 110 L 310 180 L 310 320" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" />
              <path d="M 60 410 L 110 460 L 110 660 M 340 460 L 290 510 L 290 660" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" />
              <path d="M 200 610 L 200 690" stroke="#3b82f6" strokeWidth="2" />
              <circle cx="90" cy="130" r="3" fill="#60a5fa" />
              <circle cx="310" cy="180" r="3" fill="#60a5fa" />
              <circle cx="110" cy="460" r="3" fill="#60a5fa" />
              <circle cx="290" cy="510" r="3" fill="#60a5fa" />
            </svg>

            
            <h3 className="text-lg font-black uppercase tracking-widest text-center text-white/90 z-10 mb-4 font-inter">Leaderboard</h3>

            
            <div className="flex flex-col items-center mb-6 z-10">
              <div className="w-16 h-16 bg-[#FFC300] rounded-xl flex items-center justify-center relative shadow-lg shadow-yellow-500/10">
                <svg viewBox="0 0 24 24" width="34" height="34" fill="currentColor" className="text-[#0C0F12]">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
                
                <div className="absolute top-[-5px] right-[-5px] bg-[#0C0F12] border border-[#FFC300] rounded-full p-0.5">
                  <svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor" className="text-[#FFC300]">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                </div>
              </div>
              <span className="text-[11px] text-white/70 uppercase tracking-wider font-extrabold mt-3">#01 - Player Name</span>
              <span className="text-3xl font-black tracking-widest text-white mt-0.5">508754</span>
            </div>

            
            <div className="flex flex-col gap-2 z-10">
              {leaderboardData.slice(1).map((player) => (
                <div 
                  key={player.rank} 
                  className="bg-[#12161A]/95 border border-white/5 py-2 px-3 rounded-xl flex justify-between items-center"
                >
                  <div className="flex items-center">
                    <span className="w-7 h-6 border border-white/10 rounded flex items-center justify-center text-[10px] font-black text-white/50 bg-black/20 mr-3">
                      {player.rank < 10 ? `0${player.rank}` : player.rank}
                    </span>
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" style={{ color: player.themeColor }} className="mr-2.5">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </svg>
                    <span className="text-xs font-bold text-white/90 font-roboto">{player.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-black text-white/95 tracking-wide">{player.score}</span>
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" style={{ color: player.themeColor }}>
                      <path d="M12 2.24l7 3v5.6c0 4.7-3 9.1-7 10.4-4-1.3-7-5.7-7-10.4V5.24l7-3z" fillOpacity="0.2" stroke="currentColor" strokeWidth="2" />
                      <circle cx="12" cy="11.5" r="1.5" fill="currentColor" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      
      <section className="bg-[#151414] py-20 border-t border-white/5 max-w-[1440px] mx-auto">
        <div className="px-6 md:px-12">
          
          <div className="mb-12 text-left">
            <h2 className="text-3xl font-black font-inter uppercase text-white tracking-tight">Join the Ecosystem</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            
            <div className="bg-[#1A1919] border border-white/5 p-8 rounded-[24px] shadow-lg">
              <h3 className="text-md font-black uppercase tracking-wider mb-6 text-white font-inter">Become In Judge</h3>
              <form onSubmit={(e) => handleFormSubmit(e, 'judge')} className="flex flex-col gap-4">
                <input 
                  type="text" 
                  placeholder="Name" 
                  value={enrollForms.judge.name}
                  onChange={(e) => handleInputChange('judge', 'name', e.target.value)}
                  className="bg-[#151414] border border-white/5 rounded-lg py-3 px-4 text-sm text-white placeholder-white/30 focus:border-[#FF2B49]/50 transition-colors"
                />
                <input 
                  type="text" 
                  placeholder="Location" 
                  value={enrollForms.judge.location}
                  onChange={(e) => handleInputChange('judge', 'location', e.target.value)}
                  className="bg-[#151414] border border-white/5 rounded-lg py-3 px-4 text-sm text-white placeholder-white/30 focus:border-[#FF2B49]/50 transition-colors"
                />
                <input 
                  type="text" 
                  placeholder="Enroll" 
                  value={enrollForms.judge.enroll}
                  onChange={(e) => handleInputChange('judge', 'enroll', e.target.value)}
                  className="bg-[#151414] border border-white/5 rounded-lg py-3 px-4 text-sm text-white placeholder-white/30 focus:border-[#FF2B49]/50 transition-colors"
                />
                <button type="submit" className="bg-[#FF2B49] hover:bg-[#e0203d] text-white font-black uppercase py-3 rounded-lg text-xs tracking-wider transition-colors mt-2">
                  Sign Up
                </button>
              </form>
            </div>

            
            <div className="bg-[#1A1919] border border-white/5 p-8 rounded-[24px] shadow-lg">
              <h3 className="text-md font-black uppercase tracking-wider mb-6 text-white font-inter">Volunteer</h3>
              <form onSubmit={(e) => handleFormSubmit(e, 'volunteer')} className="flex flex-col gap-4">
                <input 
                  type="text" 
                  placeholder="Name" 
                  value={enrollForms.volunteer.name}
                  onChange={(e) => handleInputChange('volunteer', 'name', e.target.value)}
                  className="bg-[#151414] border border-white/5 rounded-lg py-3 px-4 text-sm text-white placeholder-white/30 focus:border-[#FF2B49]/50 transition-colors"
                />
                <input 
                  type="text" 
                  placeholder="Location" 
                  value={enrollForms.volunteer.location}
                  onChange={(e) => handleInputChange('volunteer', 'location', e.target.value)}
                  className="bg-[#151414] border border-white/5 rounded-lg py-3 px-4 text-sm text-white placeholder-white/30 focus:border-[#FF2B49]/50 transition-colors"
                />
                <input 
                  type="text" 
                  placeholder="Enroll" 
                  value={enrollForms.volunteer.enroll}
                  onChange={(e) => handleInputChange('volunteer', 'enroll', e.target.value)}
                  className="bg-[#151414] border border-white/5 rounded-lg py-3 px-4 text-sm text-white placeholder-white/30 focus:border-[#FF2B49]/50 transition-colors"
                />
                <button type="submit" className="bg-[#FF2B49] hover:bg-[#e0203d] text-white font-black uppercase py-3 rounded-lg text-xs tracking-wider transition-colors mt-2">
                  Sign Up
                </button>
              </form>
            </div>

            
            <div className="bg-[#1A1919] border border-white/5 p-8 rounded-[24px] shadow-lg">
              <h3 className="text-md font-black uppercase tracking-wider mb-6 text-white font-inter">Community Member</h3>
              <form onSubmit={(e) => handleFormSubmit(e, 'member')} className="flex flex-col gap-4">
                <input 
                  type="text" 
                  placeholder="Name" 
                  value={enrollForms.member.name}
                  onChange={(e) => handleInputChange('member', 'name', e.target.value)}
                  className="bg-[#151414] border border-white/5 rounded-lg py-3 px-4 text-sm text-white placeholder-white/30 focus:border-[#FF2B49]/50 transition-colors"
                />
                <input 
                  type="text" 
                  placeholder="Location" 
                  value={enrollForms.member.location}
                  onChange={(e) => handleInputChange('member', 'location', e.target.value)}
                  className="bg-[#151414] border border-white/5 rounded-lg py-3 px-4 text-sm text-white placeholder-white/30 focus:border-[#FF2B49]/50 transition-colors"
                />
                <input 
                  type="text" 
                  placeholder="Enroll" 
                  value={enrollForms.member.enroll}
                  onChange={(e) => handleInputChange('member', 'enroll', e.target.value)}
                  className="bg-[#151414] border border-white/5 rounded-lg py-3 px-4 text-sm text-white placeholder-white/30 focus:border-[#FF2B49]/50 transition-colors"
                />
                <button type="submit" className="bg-[#FF2B49] hover:bg-[#e0203d] text-white font-black uppercase py-3 rounded-lg text-xs tracking-wider transition-colors mt-2">
                  Sign Up
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

      
      <section className="py-20 bg-[#1A1919] border-t border-white/5 max-w-[1440px] mx-auto">
        <div className="px-6 md:px-12">
          <h4 className="text-sm font-black uppercase tracking-widest text-white/90 mb-12">SPONSORS</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-y-12 gap-x-12 max-w-[1100px]">
            
            <div className="flex items-center gap-4 text-white/80">
              <svg viewBox="0 0 50 50" width="46" height="46" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-white/60">
                <circle cx="25" cy="25" r="22" strokeWidth="2.2" />
                <circle cx="25" cy="25" r="18" strokeDasharray="3 2" />
                <rect x="18" y="15" width="14" height="20" rx="1" strokeWidth="1.8" />
                <path d="M21 20h8M21 25h8M21 30h8" strokeWidth="1.2" />
              </svg>
              <span className="font-extrabold text-xs md:text-sm tracking-widest uppercase text-white/85 font-inter">NIT DELHI</span>
            </div>

            
            <div className="flex items-center gap-4 text-white/80">
              <div className="flex flex-col items-center">
                <svg viewBox="0 0 50 40" width="46" height="38" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-white/60">
                  <path d="M15 11l4 6M35 11l-4 6" strokeWidth="2.2" />
                  <circle cx="15" cy="11" r="1.5" fill="currentColor" />
                  <circle cx="35" cy="11" r="1.5" fill="currentColor" />
                  <rect x="16" y="17" width="18" height="14" rx="4" fill="#1A1919" strokeWidth="2" />
                  <circle cx="21" cy="23" r="1.5" fill="currentColor" />
                  <circle cx="29" cy="23" r="1.5" fill="currentColor" />
                  <path d="M22 27h6" strokeWidth="1.5" strokeLinecap="round" />
                  <rect x="13" y="21" width="3" height="6" rx="1" />
                  <rect x="34" y="21" width="3" height="6" rx="1" />
                </svg>
                <span className="text-[7px] font-black tracking-widest text-white/40 mt-1 uppercase font-inter leading-none">INDIAN BIT</span>
              </div>
              <span className="font-extrabold text-xs md:text-sm tracking-widest uppercase text-white/85 font-inter">INDIAN BIT</span>
            </div>

            
            <div className="flex items-center gap-4 text-white/80">
              <svg viewBox="0 0 50 50" width="46" height="46" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-white/60">
                <circle cx="25" cy="25" r="21" strokeWidth="2" />
                <circle cx="25" cy="25" r="7" strokeWidth="2" />
                <path d="M25 4v4M25 42v4M4 25h4M42 25h4" strokeWidth="2.5" />
                <path d="M10 10l3 3M37 37l3 3M10 40l3-3M37 13l3-3" strokeWidth="1.5" />
              </svg>
              <span className="font-extrabold text-xs md:text-sm tracking-widest uppercase text-white/85 font-inter">NIT SILCHAR</span>
            </div>

            
            <div className="flex items-center gap-4 text-white/80">
              <div className="flex items-center gap-2">
                <svg viewBox="0 0 50 20" width="50" height="20" className="text-white">
                  <path d="M2 10l8-6 3 3-5 5h8l-3 4-11-6z" fill="#FF2B49" />
                  <path d="M14 10l8-6 3 3-5 5h8l-3 4-11-6z" fill="#FF2B49" opacity="0.8" />
                </svg>
                <div className="flex flex-col text-[8px] font-black tracking-widest text-white/40 leading-none font-inter">
                  <span>DELHIVERY</span>
                  <span className="text-[6px] text-red-500">ROBOTICS</span>
                </div>
              </div>
              <div className="leading-tight font-inter">
                <span className="font-extrabold text-xs md:text-sm tracking-wider uppercase text-white/85 block">ROBO</span>
                <span className="font-extrabold text-xs md:text-sm tracking-wider uppercase text-white/85 block">COMPANY</span>
              </div>
            </div>

            
            <div className="flex items-center gap-4 text-white/80">
              <svg viewBox="0 0 50 50" width="46" height="46" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-white/60">
                <circle cx="25" cy="25" r="21" strokeDasharray="6 3" strokeWidth="3.2" />
                <circle cx="25" cy="25" r="23" strokeWidth="1" />
                <circle cx="25" cy="25" r="16" fill="#1A1919" strokeWidth="2.2" />
                <path d="M25 12v26M12 25h26" strokeWidth="1.2" />
                <circle cx="25" cy="25" r="8" strokeWidth="1.5" />
              </svg>
              <span className="font-extrabold text-xs md:text-sm tracking-widest uppercase text-white/85 font-inter">IIT BOMBAY</span>
            </div>

            
            <div className="flex items-center gap-4 text-white/80">
              <div className="flex items-center gap-1.5 text-white/40">
                <svg viewBox="0 0 20 20" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="2" width="16" height="16" rx="1" stroke="currentColor" strokeWidth="1.8" />
                  <circle cx="10" cy="10" r="3" />
                </svg>
                <span className="text-[9px] font-semibold tracking-wide italic font-serif">General Robotics</span>
              </div>
              <div className="leading-tight font-inter ml-1">
                <span className="font-extrabold text-xs md:text-sm tracking-wider uppercase text-white/85 block">ROBO</span>
                <span className="font-extrabold text-xs md:text-sm tracking-wider uppercase text-white/85 block">COMPANY</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      <footer className="bg-[#0A0A0A] border-t border-white/5 py-20 px-6 md:px-12 text-[#ffffff8c] max-w-[1440px] mx-auto font-roboto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8">
          
          
          <div className="flex flex-col">
            <h4 className="text-xs font-black uppercase tracking-widest text-white mb-6 font-inter">QUICK LINKS</h4>
            <div className="grid grid-cols-2 gap-x-12 gap-y-3.5 max-w-[400px]">
              <div className="flex flex-col gap-3">
                <a href="#arena" className="hover:text-white transition-colors text-xs font-bold text-white/55 tracking-wide">The Arena</a>
                <a href="#episodes" className="hover:text-white transition-colors text-xs font-bold text-white/55 tracking-wide">Episodes</a>
                <a href="#ranks" className="hover:text-white transition-colors text-xs font-bold text-white/55 tracking-wide">National Rankings</a>
                <a href="#programs" className="hover:text-white transition-colors text-xs font-bold text-white/55 tracking-wide">Programs</a>
                <a href="#rules" className="hover:text-white transition-colors text-xs font-bold text-white/55 tracking-wide">Rulebooks</a>
              </div>
              <div className="flex flex-col gap-3">
                <a href="#team" className="hover:text-white transition-colors text-xs font-bold text-white/55 tracking-wide">Join the Team</a>
                <a href="#sponsorships" className="hover:text-white transition-colors text-xs font-bold text-white/55 tracking-wide">Sponsorships</a>
                <a href="#help" className="hover:text-white transition-colors text-xs font-bold text-white/55 tracking-wide">Help Center</a>
                <a href="#contact" className="hover:text-white transition-colors text-xs font-bold text-white/55 tracking-wide">Contact Us</a>
                <a href="#legal" className="hover:text-white transition-colors text-xs font-bold text-white/55 tracking-wide">Legal</a>
              </div>
            </div>
          </div>

          
          <div className="flex flex-col items-start md:items-end justify-start">
            <h4 className="text-xs font-black uppercase tracking-widest text-white mb-6 font-inter">SOCIAL MEDIA</h4>
            <div className="flex gap-4 items-center">
              <a href="#" className="text-white/40 hover:text-white transition-colors border border-white/10 rounded-full p-2.5 bg-white/5">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.107C19.52 3.5 12 3.5 12 3.5s-7.519 0-9.388.556a3.003 3.003 0 0 0-2.11 2.107C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.107c1.869.556 9.388.556 9.388.556s7.52 0 9.388-.556a3.003 3.003 0 0 0 2.11-2.107C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
              <a href="#" className="text-white/40 hover:text-white transition-colors border border-white/10 rounded-full p-2.5 bg-white/5">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="#" className="text-white/40 hover:text-white transition-colors border border-white/10 rounded-full p-2.5 bg-white/5">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="#" className="text-white/40 hover:text-white transition-colors border border-white/10 rounded-full p-2.5 bg-white/5">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
