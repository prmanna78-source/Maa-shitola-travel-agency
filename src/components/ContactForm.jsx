import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 2000);
  };

  return (
    <section id="contact" className="section-padding" style={{ position: "relative" }}>
      <div className="container">
        <div className="text-center" style={{ marginBottom: "3rem" }}>
          <h2 className="text-4xl text-gold" style={{ marginBottom: "1rem" }}>Enquire Now</h2>
          <p className="text-lg text-secondary">Plan your perfect trip with us today.</p>
        </div>

        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          {isSuccess ? (
            <div className="card text-center" style={{ padding: "4rem 2rem", display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
              <CheckCircle size={64} className="text-gold" />
              <h3 className="text-2xl font-serif">Inquiry Received</h3>
              <p className="text-secondary">Thank you for reaching out. Debarun will contact you shortly to discuss your travel plans.</p>
              <button className="btn btn-outline" style={{ marginTop: "1rem" }} onClick={() => setIsSuccess(false)}>
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="card" style={{ padding: "2rem" }}>
              <div className="grid md:grid-cols-2 gap-6" style={{ marginBottom: "1.5rem" }}>
                <div>
                  <label className="text-sm font-medium" style={{ display: "block", marginBottom: "0.5rem" }}>Full Name</label>
                  <input required type="text" className="input" placeholder="Your Full Name" />
                </div>
                <div>
                  <label className="text-sm font-medium" style={{ display: "block", marginBottom: "0.5rem" }}>Mobile Number</label>
                  <input required type="tel" className="input" placeholder="Your Mobile Number" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6" style={{ marginBottom: "1.5rem" }}>
                <div>
                  <label className="text-sm font-medium" style={{ display: "block", marginBottom: "0.5rem" }}>Destination</label>
                  <input required type="text" className="input" placeholder="e.g., Darjeeling, Sikkim" />
                </div>
                <div>
                  <label className="text-sm font-medium" style={{ display: "block", marginBottom: "0.5rem" }}>Expected Date</label>
                  <input required type="text" className="input" placeholder="e.g., January 2027" />
                </div>
              </div>

              <div style={{ marginBottom: "1.5rem" }}>
                <label className="text-sm font-medium" style={{ display: "block", marginBottom: "0.5rem" }}>Travelers</label>
                <input required type="text" className="input" placeholder="e.g., 4 Adults, 2 Children" />
              </div>

              <div style={{ marginBottom: "2rem" }}>
                <label className="text-sm font-medium" style={{ display: "block", marginBottom: "0.5rem" }}>Additional Details</label>
                <textarea className="input" rows="4" placeholder="Any specific requirements (e.g., need Ertiga)"></textarea>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: "100%", padding: "1rem" }} disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : (
                  <>
                    <Send size={18} style={{ marginRight: "0.5rem" }} /> Send Inquiry
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
