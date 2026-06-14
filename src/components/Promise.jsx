import { ShieldCheck, HeartHandshake, Map } from "lucide-react";

const promises = [
  {
    icon: <ShieldCheck size={32} className="text-gold" />,
    title: "100% Safety Guarantee",
    description: "Your safety is our top priority. Our fleet is regularly maintained and our drivers are highly experienced."
  },
  {
    icon: <HeartHandshake size={32} className="text-gold" />,
    title: "Personalized Support",
    description: "From booking to drop-off, Debarun da and the team ensure all your needs are met promptly."
  },
  {
    icon: <Map size={32} className="text-gold" />,
    title: "Expert Local Knowledge",
    description: "Discover hidden gems and the best routes with our deep understanding of the region."
  }
];

export default function PromiseSection() {
  return (
    <section className="section-padding" style={{ position: "relative" }}>
      <div className="container">
        <div className="text-center" style={{ marginBottom: "3rem" }}>
          <h2 className="text-4xl text-gold" style={{ marginBottom: "1rem" }}>Why Travelers Choose Us</h2>
          <p className="text-lg text-secondary">Our promise to deliver the best travel experience.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {promises.map((item, idx) => (
            <div key={idx} className="glass-panel flex flex-col items-center text-center p-6" style={{ borderRadius: "1rem" }}>
              <div style={{ marginBottom: "1rem", padding: "1rem", backgroundColor: "var(--bg-primary)", borderRadius: "50%", boxShadow: "var(--shadow-sm)" }}>
                {item.icon}
              </div>
              <h3 className="text-xl font-serif" style={{ marginBottom: "0.5rem" }}>{item.title}</h3>
              <p className="text-secondary">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
