import { useEffect, useRef, useState } from 'react';
import { MessageSquare, Lightbulb, Film, Sparkles, Send, CheckCircle, Layers, MonitorPlay } from 'lucide-react';

// --- DATA: Refined for Video Editing Workflow ---
const steps = [
  {
    icon: MessageSquare,
    title: 'Discovery & Vibe',
    description: 'We discuss your vision, target audience, and the raw footage to align on the perfect narrative tone.',
    color: 'from-orange-600 to-red-600', 
  },
  {
    icon: Layers, // Changed icon
    title: 'The Rough Cut',
    description: 'Assembling the raw clips into a structured timeline. Selecting the best takes and setting the pacing.',
    color: 'from-red-600 to-orange-500', 
  },
  {
    icon: MonitorPlay, // Changed icon
    title: 'Visual Effects',
    description: 'Adding dynamic transitions, text overlays, and motion graphics to boost retention.',
    color: 'from-orange-500 to-amber-500', 
  },
  {
    icon: Sparkles,
    title: 'Sound & Color',
    description: 'The magic layer. Professional Color Grading (Lumetri/DaVinci) and immersive Sound Design (SFX).',
    color: 'from-amber-500 to-red-500', 
  },
  {
    icon: CheckCircle,
    title: 'Revisions',
    description: 'collaborative feedback rounds to ensure every frame matches your expectations.',
    color: 'from-red-500 to-orange-600', 
  },
  {
    icon: Send,
    title: 'Final Render',
    description: 'High-quality export in your required formats (4K/1080p), ready for upload.',
    color: 'from-orange-600 to-amber-600', 
  },
];

const WorkflowSection = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Auto-scroll through steps (Pauses if user interacts - optional, but kept simple here)
  useEffect(() => {
    if (!isVisible) return;
    const interval = setInterval(() => {
      setActiveStep(prev => (prev + 1) % steps.length);
    }, 3000); // Changes every 3 seconds
    return () => clearInterval(interval);
  }, [isVisible]);

  return (
    <section 
      id="process"
      ref={sectionRef}
      className="relative px-4 py-20 md:px-6 md:pt-32 md:pb-20 overflow-hidden bg-black"
    >
      {/* 1. SEAMLESS BLEND GRADIENTS */}
      <div className="absolute top-0 left-0 z-10 w-full h-32 pointer-events-none bg-gradient-to-b from-black to-transparent" />

      {/* 2. BACKGROUND STREAKS (Flying Embers) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div 
            key={i}
            className={`absolute h-[1px] bg-gradient-to-r from-transparent via-orange-500/40 to-transparent transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
            style={{ 
              top: `${20 + i * 15}%`, 
              left: '-10%', 
              right: '-10%',
              transform: `rotate(${-5 + i * 2}deg)`,
              transitionDelay: `${i * 100}ms`
            }}
          />
        ))}
        {/* Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-600/5 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-20 max-w-6xl mx-auto">
        
        {/* HEADER */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 border rounded-full bg-white/5 border-white/10 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></span>
              <span className="text-orange-500 text-[10px] font-mono tracking-[0.3em] uppercase">
                The Process
              </span>
            </div>
          <h2 className="text-5xl font-bold font-cinematic md:text-7xl text-gray-200">
            MY <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">WORKFLOW</span>
          </h2>
        </div>

        {/* TIMELINE */}
        <div className="relative">
          {/* Central Magma Line (Desktop Only) */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-orange-500/20 to-transparent hidden lg:block" />

          <div className="space-y-12 lg:space-y-0">
            {steps.map((step, i) => {
              const Icon = step.icon;
              const isLeft = i % 2 === 0;
              const isActive = activeStep === i;

              return (
                <div
                  key={step.title}
                  className={`relative lg:grid lg:grid-cols-2 lg:gap-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                  style={{ transitionDelay: `${i * 150}ms` }}
                >
                  {/* CARD CONTENT */}
                  <div className={`${isLeft ? 'lg:text-right lg:pr-12' : 'lg:col-start-2 lg:pl-12'}`}>
                    <div 
                      className={`
                        group relative p-8 rounded-xl transition-all duration-500 cursor-pointer border
                        ${isActive 
                          ? 'bg-white/5 border-orange-500/50 shadow-[0_0_30px_-10px_rgba(255,87,34,0.3)] scale-105' 
                          : 'bg-[#0A0A0A] border-white/5 hover:border-white/10 hover:bg-white/5'}
                      `}
                      // Mouse Enter par active step set kar dete hain taaki user control kar sake
                      onMouseEnter={() => setActiveStep(i)}
                    >
                      {/* Active Glow Overlay */}
                      {isActive && <div className="absolute inset-0 pointer-events-none rounded-xl bg-orange-500/5 animate-pulse"></div>}

                      <div className={`flex items-center gap-6 mb-4 ${isLeft ? 'lg:flex-row-reverse' : ''}`}>
                        
                        {/* Icon Box */}
                        <div className={`
                          w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-500 border shrink-0
                          ${isActive 
                             ? `bg-gradient-to-br ${step.color} border-transparent shadow-lg text-white scale-110` 
                             : 'bg-white/5 border-white/10 text-orange-500 group-hover:text-white group-hover:bg-white/10'}
                        `}>
                          <Icon className="w-6 h-6" />
                        </div>

                        <div>
                          <span className="text-orange-500 font-mono text-[10px] tracking-widest uppercase block mb-1">
                            Step 0{i + 1}
                          </span>
                          <h3 className="text-2xl font-bold transition-colors font-cinematic text-gray-200 group-hover:text-white">
                            {step.title}
                          </h3>
                        </div>
                      </div>
                      
                      <p className="text-sm leading-relaxed transition-colors text-gray-400 font-body group-hover:text-gray-300">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* CENTER CONNECTOR DOT (Desktop) */}
                  <div className="absolute items-center justify-center hidden -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 lg:flex">
                    {/* Outer Ring */}
                    <div className={`w-8 h-8 rounded-full border-2 transition-all duration-500 flex items-center justify-center ${isActive ? 'border-orange-500 scale-110' : 'border-white/10 bg-black'}`}>
                       {/* Inner Dot */}
                       <div className={`w-3 h-3 rounded-full transition-all duration-500 ${isActive ? 'bg-orange-500 shadow-[0_0_10px_#FF5722]' : 'bg-white/20'}`}></div>
                    </div>
                    
                    {/* Pulse Effect for Active */}
                    {isActive && (
                      <div className="absolute inset-0 w-8 h-8 border rounded-full opacity-50 border-orange-500/50 animate-ping" />
                    )}
                  </div>

                </div>
              );
            })}
          </div>
        </div>

        {/* PROGRESS INDICATORS (Mobile/Bottom) */}
        <div className={`flex justify-center gap-3 mt-16 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          {steps.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveStep(i)}
              className={`h-1 rounded-full transition-all duration-300 ${activeStep === i ? 'w-12 bg-orange-500 shadow-[0_0_8px_#f97316]' : 'w-2 bg-white/10 hover:bg-white/20'}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default WorkflowSection;