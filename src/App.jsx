import "./App.css";
import BackgroundAnimation from "./components/BackgroundAnimation";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Trust from "./Components/Trust";
import Features from "./Components/Features";
import Testimonials from "./Components/Testimonials";
import Role from "./Components/Role";
import FAQ from "./Components/FAQ";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";


function App() {
  return (
    <div className="app">
      <BackgroundAnimation />
      <Navbar />

      <main>
        <Hero />
        <Trust />
        <Features />
        <Role/>
        <Testimonials />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;