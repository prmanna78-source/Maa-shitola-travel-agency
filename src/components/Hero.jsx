import heroBg from '../assets/hero_bg.png';
import logo from '../assets/logo.jpg';
import { MessageCircle } from "lucide-react";

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" style={{
      position: "relative",
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      backgroundImage: `url(${heroBg})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      color: "white"
    }}>
      <div className="hero-overlay" style={{
        position: "absolute",
        inset: 0,
        zIndex: 1
      }}></div>
      
      <div className="container" style={{ position: "relative", zIndex: 2, paddingTop: "80px" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: "2rem", animation: "fadeIn 1s ease-out" }}>
            <img src={logo} alt="Maa Shitola Logo" style={{ width: "120px", height: "120px", borderRadius: "50%", objectFit: "cover", border: "3px solid var(--accent-gold)", boxShadow: "0 8px 25px rgba(0,0,0,0.5)", marginBottom: "1rem" }} />
            <h2 className="font-serif text-4xl md:text-5xl font-bold" style={{ color: "var(--accent-gold)", textShadow: "0 4px 12px rgba(0,0,0,0.8)", margin: 0, lineHeight: "1.2" }}>
              Maa Shitola <span style={{ color: "white" }}>Travel Agency</span>
            </h2>
          </div>
          <h1 className="text-5xl font-serif" style={{ color: "white", marginBottom: "1.5rem", textShadow: "0 4px 12px rgba(0,0,0,0.5)" }}>
            Explore India with Comfort, Safety & Trust
          </h1>
          <p className="text-xl font-sans" style={{ color: "#e5e5e5", marginBottom: "2rem" }}>
            Premium Tour Packages & Reliable Vehicle Rentals. Rooted in Purba Bardhaman.
          </p>
          
          <div className="flex justify-center gap-4" style={{ flexWrap: "wrap" }}>
            <button className="btn btn-primary" onClick={() => scrollTo("packages")}>
              View Packages
            </button>
            <a href="https://wa.me/918944958662" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp gap-2">
              <MessageCircle size={20} />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
