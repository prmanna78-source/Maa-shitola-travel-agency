import { Moon, Sun } from "lucide-react";
import logo from '../assets/logo.jpg';

export default function Navbar() {
  return (
    <nav style={{
      position: "fixed",
      top: 0,
      width: "100%",
      background: "rgba(255, 255, 255, 0.1)",
      backdropFilter: "blur(12px)",
      WebkitBackdropFilter: "blur(12px)",
      borderBottom: "1px solid rgba(255, 255, 255, 0.2)",
      zIndex: 100,
      padding: "1rem 0"
    }}>
      <div className="container flex justify-between items-center">
        <a href="#home" style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "0.75rem", textDecoration: "none" }}>
          <img src={logo} alt="Maa Shitola Travel Agency Logo" className="nav-logo-img" style={{ height: "50px", width: "50px", objectFit: "cover", borderRadius: "0.5rem", boxShadow: "var(--shadow-sm)" }} />
          <div>
            <h1 className="font-serif text-xl font-bold nav-logo-title" style={{ margin: 0, color: "var(--accent-gold)", lineHeight: "1.2", textShadow: "0 2px 4px rgba(0,0,0,0.8)" }}>
              Maa Shitola
            </h1>
            <span className="text-sm font-sans" style={{ color: "white", letterSpacing: "1px", lineHeight: "1", textShadow: "0 2px 4px rgba(0,0,0,0.8)" }}>TRAVEL AGENCY</span>
          </div>
        </a>
        
        <div className="flex items-center gap-6" style={{ display: "none" }} id="desktop-menu">
          <a href="#home" className="font-sans font-medium" style={{ color:"var(--text-primary)", textDecoration: "none" }}>Home</a>
          <a href="#packages" className="font-sans font-medium" style={{ color:"var(--text-primary)", textDecoration: "none" }}>Packages</a>
          <a href="#fleet" className="font-sans font-medium" style={{ color:"var(--text-primary)", textDecoration: "none" }}>Fleet</a>
          <a href="#testimonials" className="font-sans font-medium" style={{ color:"var(--text-primary)", textDecoration: "none" }}>Testimonials</a>
          <a href="#contact" className="font-sans font-medium" style={{ color:"var(--text-primary)", textDecoration: "none" }}>Contact</a>
        </div>

        <div className="flex items-center gap-4">
          <a href="#contact" className="btn btn-outline nav-enquire-btn" style={{ textDecoration: "none" }}>
            Enquire Now
          </a>
        </div>
      </div>
      <style>{`
        @media (min-width: 768px) {
          #desktop-menu { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
