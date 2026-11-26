import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import OtherProjects from "./components/OtherProjects";
import Beyond from "./components/Beyond";
import TelegramCTA from "./components/TelegramCTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Services />
        <OtherProjects />
        <Beyond />
        <TelegramCTA />
      </main>
      <Footer />
    </div>
  );
}
