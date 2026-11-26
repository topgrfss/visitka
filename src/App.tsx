import { lazy, Suspense, useEffect, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import OtherProjects from "./components/OtherProjects";
import Beyond from "./components/Beyond";
import TelegramCTA from "./components/TelegramCTA";
import Footer from "./components/Footer";

// Презентация с Three.js/стилями загружается только при переходе на направление.
const DirectionPage = lazy(() => import("./components/DirectionPage"));

/** Хеш-роутинг: работает на статическом хостинге без настроек nginx. */
function currentDirection(): string | null {
  const match = window.location.hash.match(/^#\/directions\/([^/?]+)/);
  return match ? decodeURIComponent(match[1]) : null;
}

export default function App() {
  const [direction, setDirection] = useState<string | null>(currentDirection);

  useEffect(() => {
    const onHashChange = () => {
      setDirection(currentDirection());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  if (direction) {
    return (
      <Suspense
        fallback={
          <div className="route-loading" role="status">
            Загружаем направление…
          </div>
        }
      >
        <DirectionPage key={direction} slug={direction} />
      </Suspense>
    );
  }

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
