import darjeelingImg from '../assets/darjeeling.png';
import gangtokImg from '../assets/gangtok.png';
import sikkimImg from '../assets/sikkim.png';
import puriImg from '../assets/puri.png';
import logo from '../assets/logo.jpg';
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";

const packages = [
  {
    id: 1,
    title: "Darjeeling Escape",
    duration: "4N / 5D",
    image: darjeelingImg,
    highlights: ["Toy Train Ride", "Tea Gardens", "Tiger Hill Sunrise", "Himalayan Views"]
  },
  {
    id: 2,
    title: "Gangtok Getaway",
    duration: "3N / 4D",
    image: gangtokImg,
    highlights: ["Tsomgo Lake", "Nathu La Pass", "Rumtek Monastery", "MG Marg Walk"]
  },
  {
    id: 3,
    title: "Sikkim Explorer",
    duration: "5N / 6D",
    image: sikkimImg,
    highlights: ["Pelling Views", "Yuksom History", "Khecheopalri Lake", "Ancient Monasteries"]
  },
  {
    id: 4,
    title: "Puri Pilgrimage",
    duration: "3N / 4D",
    image: puriImg,
    highlights: ["Jagannath Temple", "Puri Golden Beach", "Konark Sun Temple", "Chilika Lake"]
  },
  {
    id: 5,
    title: "Digha Coastal Retreat",
    duration: "2N / 3D",
    image: "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=600&q=80",
    highlights: ["New Digha Beach", "Marine Aquarium", "Amarabati Park", "Udaipur Beach"]
  },
  {
    id: 6,
    title: "Dooars Wildlife Safari",
    duration: "4N / 5D",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&q=80",
    highlights: ["Gorumara National Park", "Jaldapara Safari", "Murti River", "Lush Tea Estates"]
  },
  {
    id: 7,
    title: "Kolkata Sightseeing",
    duration: "Full Day",
    image: "https://images.unsplash.com/photo-1558431382-27e303142255?w=600&q=80",
    highlights: ["Victoria Memorial", "Howrah Bridge", "Dakshineswar Temple", "Science City"]
  },
  {
    id: 8,
    title: "Custom Tour Packages",
    duration: "Flexible",
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&q=80",
    highlights: ["Personalized Itinerary", "Any Destination", "Budget Friendly", "24/7 Support"]
  },
  {
    id: 9,
    title: "Cab Booking Services",
    duration: "Anytime",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&q=80",
    highlights: ["Outstation Trips", "Airport Transfers", "Local Sightseeing", "Comfortable Fleet"]
  }
];

export default function Packages() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="packages" className="section-padding" style={{ position: "relative" }}>
      <div className="container">
        <div className="text-center" style={{ marginBottom: "3rem" }}>
          <h2 className="text-4xl text-gold" style={{ marginBottom: "1rem" }}>Our Premium Tour Packages</h2>
          <p className="text-lg text-secondary">Discover meticulously crafted itineraries for unforgettable journeys.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg) => (
            <div key={pkg.id} className="card flex flex-col">
              <div style={{ position: "relative", height: "200px", overflow: "hidden" }}>
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.3s ease" }}
                  className="pkg-img"
                />
                <div style={{ position: "absolute", top: "10px", right: "10px", backgroundColor: "var(--accent-gold)", color: "#000", padding: "0.25rem 0.75rem", borderRadius: "9999px", fontSize: "0.875rem", fontWeight: "600", display: "flex", alignItems: "center", gap: "0.25rem" }}>
                  <Clock size={16} />
                  {pkg.duration}
                </div>
              </div>
              <div style={{ padding: "1.5rem", display: "flex", flexDirection: "column", flexGrow: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                  <img src={logo} alt="Logo" style={{ width: "24px", height: "24px", borderRadius: "50%", objectFit: "cover", border: "1px solid var(--accent-gold)" }} />
                  <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase" }}>Maa Shitola Travel Agency</span>
                </div>
                <h3 className="text-xl" style={{ marginBottom: "1rem" }}>{pkg.title}</h3>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, marginBottom: "1.5rem", flexGrow: 1 }}>
                  {pkg.highlights.map((item, idx) => (
                    <li key={idx} style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.875rem" }}>
                      <MapPin size={16} style={{ color: "var(--accent-gold)" }} />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="package-actions" style={{ display: "flex", gap: "0.5rem", width: "100%" }}>
                  <a
                    href={`https://wa.me/918944958662?text=Hi!%20I'm%20interested%20in%20the%20${encodeURIComponent(pkg.title)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="creative-btn creative-btn-whatsapp"
                  >
                    <div className="creative-btn-bg"></div>
                    <span className="creative-btn-text1">WhatsApp</span>
                    <div className="creative-btn-text2">
                      <span>WhatsApp</span>
                      <MessageCircle size={15} />
                    </div>
                  </a>
                  <a
                    href="tel:+918944958662"
                    className="creative-btn creative-btn-call"
                  >
                    <div className="creative-btn-bg"></div>
                    <span className="creative-btn-text1">Call Now</span>
                    <div className="creative-btn-text2">
                      <span>Call Now</span>
                      <Phone size={15} />
                    </div>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .card:hover .pkg-img { transform: scale(1.05); }
      `}</style>
    </section>
  );
}
