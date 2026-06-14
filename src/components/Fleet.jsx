import ertigaImg from '../assets/ertiga.png';
import swiftImg from '../assets/swift.png';
import { Users, Briefcase } from "lucide-react";

const fleet = [
  {
    name: "Maruti Suzuki Ertiga Tour",
    image: ertigaImg,
    capacity: "6+1 Passengers",
    luggage: "High luggage capacity",
    idealFor: "Best for family tours"
  },
  {
    name: "Maruti Suzuki Swift Dzire Tour",
    image: swiftImg,
    capacity: "4+1 Passengers",
    luggage: "Standard luggage capacity",
    idealFor: "Best for small groups/couples"
  }
];

export default function Fleet() {
  return (
    <section id="fleet" className="section-padding" style={{ position: "relative" }}>
      <div className="container">
        <div className="text-center" style={{ marginBottom: "3rem" }}>
          <h2 className="text-4xl text-gold" style={{ marginBottom: "1rem" }}>Our Premium Fleet</h2>
          <p className="text-lg text-secondary">Comfortable, well-maintained vehicles for a smooth journey.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {fleet.map((vehicle, idx) => (
            <div key={idx} className="card overflow-hidden">
              <div style={{ height: "250px", overflow: "hidden" }}>
                <img 
                  src={vehicle.image} 
                  alt={vehicle.name} 
                  style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.3s ease" }}
                  className="fleet-img"
                />
              </div>
              <div style={{ padding: "1.5rem" }}>
                <h3 className="text-2xl font-serif" style={{ marginBottom: "1rem" }}>{vehicle.name}</h3>
                <div className="flex flex-col gap-2" style={{ marginBottom: "1.5rem" }}>
                  <div className="flex items-center gap-2 text-secondary">
                    <Users size={18} className="text-gold" />
                    <span>{vehicle.capacity}</span>
                  </div>
                  <div className="flex items-center gap-2 text-secondary">
                    <Briefcase size={18} className="text-gold" />
                    <span>{vehicle.luggage}</span>
                  </div>
                </div>
                <div style={{ padding: "0.75rem", backgroundColor: "var(--bg-tertiary)", borderRadius: "0.5rem", fontSize: "0.875rem", color: "var(--text-primary)", fontWeight: "500", textAlign: "center" }}>
                  {vehicle.idealFor}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .card:hover .fleet-img { transform: scale(1.05); }
      `}</style>
    </section>
  );
}
