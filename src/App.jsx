import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { LanguageProvider } from "./context/LanguageContext";
import Cursor from "./components/Cursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import About from "./components/About";
import Services from "./components/Services";
import WhyChoose from "./components/WhyChoose";
import BeforeAfter from "./components/BeforeAfter";
import Process from "./components/Process";
import FacialAesthetics from "./components/FacialAesthetics";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Instagram from "./components/Instagram";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import StickyCTA from "./components/StickyCTA";
import ScrollToTop from "./components/ScrollToTop";

const sections = [
  { id: "hero", Component: Hero },
  { id: "trust-bar", Component: TrustBar },
  { id: "about", Component: About },
  { id: "services", Component: Services },
  { id: "why-choose", Component: WhyChoose },
  { id: "before-after", Component: BeforeAfter },
  { id: "process", Component: Process },
  { id: "facial-aesthetics", Component: FacialAesthetics },
  { id: "gallery", Component: Gallery },
  { id: "testimonials", Component: Testimonials },
  { id: "faq", Component: FAQ },
  { id: "instagram", Component: Instagram },
  { id: "contact", Component: Contact },
];

function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <LanguageProvider>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <Cursor />
        <Navbar />
        {sections.map(({ id, Component }) => (
          <section key={id} id={id}>
            <Component />
          </section>
        ))}
        <Footer />
        <FloatingWhatsApp />
        <StickyCTA />
        <ScrollToTop />
      </motion.div>
    </LanguageProvider>
  );
}

export default App;