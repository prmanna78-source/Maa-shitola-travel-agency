import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PromiseSection from './components/Promise';
import Packages from './components/Packages';
import Fleet from './components/Fleet';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import BlobBackground from './components/BlobBackground';
import { Phone, MessageCircle } from 'lucide-react';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : true;
  });

  useEffect(() => {
    // Check local storage or system preference on load
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && true)) {
      setIsDarkMode(true);
      document.body.classList.add('dark');
      document.body.classList.remove('light');
    } else {
      document.body.classList.add('light');
      document.body.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.body.classList.add('dark');
      document.body.classList.remove('light');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.add('light');
      document.body.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <div className="app-container">
      <BlobBackground />
      <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      
      <main>
        <Hero />
        <PromiseSection />
        <Packages />
        <Fleet />
        <Testimonials />
        <ContactForm />
      </main>

      <Footer />

      {/* Floating Action Buttons */}
      <a href="https://wa.me/918944958662?text=Hello%20MAA%20SHITOLA%20TRAVEL%20AGENCY,%20I%20would%20like%20information%20about%20this%20travel%20package." 
         target="_blank" rel="noopener noreferrer" 
         className="floating-btn whatsapp"
         title="Chat on WhatsApp">
        <MessageCircle size={24} />
      </a>
      
      <a href="tel:+918944958662" 
         className="floating-btn call"
         title="Call Us">
        <Phone size={24} />
      </a>
    </div>
  );
}

export default App;
