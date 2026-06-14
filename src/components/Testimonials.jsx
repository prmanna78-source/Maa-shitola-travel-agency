import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Mukherjee",
    location: "Kolkata",
    text: "Maa Shitola Travel Agency arranged our Darjeeling trip flawlessly. The Ertiga was perfectly clean, the driver was so polite, and Debarun da was always checking in on us. Highly recommended!"
  },
  {
    name: "Sunita Das",
    location: "Bardhaman",
    text: "We booked a trip to Puri for my elderly parents. The agency ensured maximum comfort. The driver was very patient. We felt completely safe and secure throughout the journey."
  },
  {
    name: "Ayan Chatterjee",
    location: "Durgapur",
    text: "Unbeatable experience in Sikkim. Everything from the route planning to the vehicle condition was top notch. A truly premium feel at very reasonable prices."
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding" style={{ position: "relative" }}>
      <div className="container">
        <div className="text-center" style={{ marginBottom: "3rem" }}>
          <h2 className="text-4xl text-gold" style={{ marginBottom: "1rem" }}>What Our Customers Say</h2>
          <p className="text-lg text-secondary">Read about the experiences of our happy travelers.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="card" style={{ padding: "2rem", display: "flex", flexDirection: "column" }}>
              <Quote size={32} className="text-gold" style={{ marginBottom: "1rem", opacity: 0.5 }} />
              <p className="text-secondary" style={{ fontStyle: "italic", flexGrow: 1, marginBottom: "1.5rem" }}>
                "{testimonial.text}"
              </p>
              <div>
                <h4 className="text-lg font-bold">{testimonial.name}</h4>
                <span className="text-sm text-muted">{testimonial.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
