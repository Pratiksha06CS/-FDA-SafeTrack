import Navbar from "../components/landing/Navbar";
import Hero from "../components/landing/Hero";
import About from "../components/landing/About";
import Features from "../components/landing/Features";
import Contact from "../components/landing/Contact";
import Footer from "../components/landing/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">

      <Navbar />

      <main>
        <Hero />
        <About />
        <Features />
        <Contact />
      </main>

      <Footer />

    </div>
  );
}