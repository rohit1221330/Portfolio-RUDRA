import { useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2, Maximize, Clapperboard } from 'lucide-react';

const ShowreelSection = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Stats Data
  const stats = [
    { value: '150+', label: 'Projects Completed' },
    { value: '2+', label: 'Years Experience' },
    { value: '50+', label: 'Happy Clients' },
    { value: '12', label: 'Awards Won' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section 
      id="showreel"
      ref={sectionRef}
      className="relative px-6 py-16 overflow-hidden bg-void"
    >
      {/* --- 1. THE MAGMA VORTEX (Background Animation) --- */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
        {/* Rotating Lava Gradient */}
        <div className="w-[150vw] h-[150vw] bg-[conic-gradient(from_0deg,transparent_0deg,#7c2d12_100deg,#ea580c_180deg,transparent_360deg)] opacity-20 blur-[100px] animate-spin-slow rounded-full"></div>
        
        {/* Core Glow */}
        <div className="absolute w-[60vw] h-[60vw] bg-orange-600/10 rounded-full blur-[120px] mix-blend-screen animate-pulse"></div>
      </div>

      {/* --- 2. CYBER GRID TEXTURE (Tech Feel) --- */}
      <div className="absolute inset-0 opacity-[0.07] pointer-events-none" 
           style={{ 
             backgroundImage: 'linear-gradient(#ea580c 1px, transparent 1px), linear-gradient(90deg, #ea580c 1px, transparent 1px)', 
             backgroundSize: '60px 60px' 
           }}>
      </div>
      
      {/* Top/Bottom Fade for Seamless Blend */}
      <div className="absolute top-0 left-0 z-10 w-full h-40 bg-gradient-to-b from-void to-transparent" />
      <div className="absolute bottom-0 left-0 z-10 w-full h-40 bg-gradient-to-t from-void to-transparent" />


      <div className="relative z-20 mx-auto max-w-7xl">
        
        {/* --- HEADER --- */}
        <div className={`text-center mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 border rounded-full bg-white/5 border-white/10 backdrop-blur-md">
            <Clapperboard className="w-4 h-4 text-orange-500" />
            <span className="text-orange-500 text-[10px] font-mono tracking-[0.3em] uppercase">
              Video Editor
            </span>
          </div>
          
          <h2 className="text-5xl font-bold tracking-tight text-white md:text-7xl font-clash">
            VISUAL <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">SHOWCASE</span>
          </h2>
        </div>

        {/* --- 3. THE VIDEO PLAYER CONTAINER --- */}
       <div
  className={`relative transition-all duration-1000 delay-300 ${
    isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
  }`}
>
  {/* Background Text */}
  <h1 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-bold text-white/[0.02] whitespace-nowrap pointer-events-none font-clash tracking-tighter select-none">
    CINEMATIC
  </h1>

  {/* Video */}
  <div className="relative max-w-5xl mx-auto aspect-video bg-[#050505] rounded-xl overflow-hidden border border-white/10 shadow-[0_0_100px_-20px_rgba(234,88,12,0.3)] z-10">
    <video
      src="/Client Work/Show reel.mp4"
      className="w-full h-full object-cover"
      autoPlay
      muted
      loop
      playsInline
      controls
    />
  </div>
</div>

        {/* --- 4. STATS (Integrated Design) --- */}
       

      </div>
    </section>
  );
};

export default ShowreelSection;
