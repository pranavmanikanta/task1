import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LogosCarousel from "./components/LogosCarousel";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <LogosCarousel />
      <Services />
      <Portfolio />
    </div>
  );
}

export default App;