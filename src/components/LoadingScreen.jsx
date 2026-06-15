import { useState, useEffect } from 'react';
import logo from '../assets/logo.jpg';
import asteryxLogo from '../assets/asteryx_logo.png'; // Make sure to save the logo as asteryx_logo.png

export default function LoadingScreen({ isLoading }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isLoading) {
      setProgress(100);
      return;
    }

    let start = null;
    const duration = 2000; // 2 seconds to hit 100%

    const animateProgress = (timestamp) => {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;
      const t = Math.min(elapsed / duration, 1);
      
      // easeOutExpo
      const easeValue = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      const currentProgress = Math.floor(easeValue * 100);
      
      setProgress(currentProgress);
      
      if (t < 1 && isLoading) {
        requestAnimationFrame(animateProgress);
      }
    };

    requestAnimationFrame(animateProgress);
  }, [isLoading]);

  return (
    <div className={`premium-loader ${!isLoading ? 'loader-exit' : ''}`}>
      <div className="loader-curtain top"></div>
      <div className="loader-curtain bottom"></div>
      
      {/* Main Center Content */}
      <div className="loader-content">
        
        {/* The Logo */}
        <div className="loader-text-mask" style={{ marginBottom: "1.5rem" }}>
          <img 
            src={logo} 
            alt="Maa Shitola Logo" 
            style={{ 
              width: "100px", 
              height: "100px", 
              borderRadius: "50%", 
              objectFit: "cover",
              border: "2px solid var(--accent-gold)",
              transform: "translateY(110%)",
              animation: "slide-up-reveal 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards"
            }} 
          />
        </div>

        <div className="loader-text-mask">
          <h2 className="loader-brand font-serif text-5xl md:text-6xl" style={{ margin: 0 }}>Maa Shitola</h2>
        </div>
        <div className="loader-text-mask" style={{ marginTop: "0.25rem" }}>
          <p className="loader-subbrand font-mono text-xs" style={{ letterSpacing: "0.4em", margin: 0 }}>TRAVEL AGENCY</p>
        </div>

        <div className="loader-progress-container">
          <div className="loader-progress-bar" style={{ width: `${progress}%` }}></div>
        </div>
        
        <div className="loader-percentage font-mono text-xs">
          {progress.toString().padStart(3, '0')}%
        </div>
      </div>

      {/* Powered By Footer wrapper (this handles the fade out) */}
      <div className="loader-content" style={{ position: "absolute", bottom: "30px", width: "100%", display: "flex", justifyContent: "center" }}>
        {/* The inner element handles the fade in */}
        <div style={{ 
          display: "flex", 
          alignItems: "center", 
          gap: "0.75rem",
          opacity: 0,
          animation: "fade-in-delay 0.5s ease forwards",
          animationDelay: "0.8s"
        }}>
          <span className="font-mono text-xs" style={{ color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em" }}>POWERED BY</span>
          <img src={asteryxLogo} alt="Asteryx Technologies" style={{ height: "24px", objectFit: "contain" }} />
        </div>
      </div>

    </div>
  );
}
