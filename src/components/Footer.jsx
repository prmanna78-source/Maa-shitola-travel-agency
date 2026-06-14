import { MapPin, Phone, Mail } from "lucide-react";
import logo from '../assets/logo.jpg';
import devLogo from '../assets/developer_logo.png';

export default function Footer() {
  return (
    <footer style={{ position: "relative", background: "rgba(255, 255, 255, 0.05)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", borderTop: "1px solid rgba(255, 255, 255, 0.2)", padding: "4rem 0 2rem 0" }}>
      <div className="container">
        <div className="grid md:grid-cols-3 gap-8" style={{ marginBottom: "3rem" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
              <img src={logo} alt="Maa Shitola Travel Agency Logo" style={{ height: "40px", width: "40px", objectFit: "cover", borderRadius: "0.5rem", boxShadow: "var(--shadow-sm)" }} />
              <div>
                <h3 className="font-serif text-2xl font-bold" style={{ color: "var(--accent-gold)", margin: 0, lineHeight: "1" }}>Maa Shitola</h3>
              </div>
            </div>
            <p className="text-sm font-sans" style={{ color: "var(--text-muted)", letterSpacing: "1px", marginBottom: "1.5rem" }}>TRAVEL AGENCY</p>
            <p className="text-secondary" style={{ maxWidth: "300px" }}>
              Premium tour packages and reliable vehicle rentals. Explore India with comfort, safety, and trust.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-xl" style={{ marginBottom: "1.5rem" }}>Contact Info</h4>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <MapPin className="text-gold" size={20} style={{ flexShrink: 0 }} />
                <span className="text-secondary">Perbirhata, Purba Bardhaman, West Bengal, India – 713103</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="text-gold" size={20} style={{ flexShrink: 0 }} />
                <a href="tel:+918944958662" className="text-secondary hover:text-gold">+91 8944958662 (Debarun Laha)</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="text-gold" size={20} style={{ flexShrink: 0 }} />
                <a href="mailto:debarunlaha@gmail.com" className="text-secondary hover:text-gold">debarunlaha@gmail.com</a>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-xl" style={{ marginBottom: "1.5rem" }}>Quick Links</h4>
            <div className="flex flex-col gap-2">
              <a href="#home" className="text-secondary hover:text-gold">Home</a>
              <a href="#packages" className="text-secondary hover:text-gold">Packages</a>
              <a href="#fleet" className="text-secondary hover:text-gold">Our Fleet</a>
              <a href="#testimonials" className="text-secondary hover:text-gold">Testimonials</a>
            </div>
          </div>
        </div>

        <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "2rem", display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem", color: "var(--text-muted)", fontSize: "0.875rem" }}>
          <div>&copy; {new Date().getFullYear()} Maa Shitola Travel Agency. All rights reserved.</div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap", justifyContent: "center" }}>
            <span>Developed by</span>
            <img src={devLogo} alt="Asteryx Technologies" style={{ height: "20px", objectFit: "contain" }} />
            <span style={{ fontWeight: "600", color: "var(--text-primary)" }}>Asteryx Technologies by UJJWAL MANNA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
