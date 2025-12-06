import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ShowreelSection from './components/ShowreelSection';
import ProjectGallery from './components/ProjectGallery';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';
import AboutSection from './components/AboutSection';
import WorkflowSection from './components/WorkflowSection';

// VideoModal import hata sakte ho agar Hero me bhi nahi chahiye

function App() {
  
  // Hero section wala button agar click kare toh usse 'scroll' karwa sakte hain showreel tak
  const scrollToShowreel = () => {
    const section = document.getElementById('work');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  }; 

  return (
    <div className="relative min-h-screen bg-void text-ash">
      <div className="bg-noise"></div>
      
      <Navbar />
      
      {/* Click karne par niche scroll hoga */}
      <Hero onPlay={scrollToShowreel} />

      {/* Ye ab khud handle karega video play */}
      <AboutSection />
      {/* <ShowreelSection /> */}
      <ProjectGallery />
      <SkillsSection />
      <WorkflowSection />
      <ContactSection />
      
      {/* Next Section Placeholder */}
      {/* <div className="flex items-center justify-center h-screen bg-surface">
        <h2 className="text-3xl font-clash text-smoke/20">WORK GALLERY NEXT...</h2>
      </div> */}

    </div>
  );
}

export default App;