import "./App.scss";
import About from "./components/About/About";
import Checklist from "./components/Checklist/Checklist";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import { useEffect } from "react";
// import WhatGive from "./components/WhatGive/WhatGive";
import HowGet from "./components/HowGet/HowGet";
import Requirements from "./components/Requirements/Requirements";
import { useRevealAnimations } from "./hooks/useRevealAnimations";
import { useRef } from "react";
import WhatWarn from "./components/WhatWarn/WhatWarn";

function App() {
  const appRef = useRef<HTMLDivElement>(null);

  useRevealAnimations(appRef);
  useEffect(() => {
    if (typeof window === "undefined") return;

    let rafId: number | null = null;

    const scrollToHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (!hash) return;

      const el = document.getElementById(hash);
      if (!el) return;

      el.scrollIntoView({
        behavior: "auto",
        block: "start",
      });
    };

    rafId = window.requestAnimationFrame(scrollToHash);

    const handleHashChange = () => {
      scrollToHash();
    };

    window.addEventListener("hashchange", handleHashChange);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }

      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const sectionIds = [
      "hero",
      "howToGet",
      "whatGive",
      "about",
      "recomendations",
      "checklist",
      "contacts",
    ];

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (!sections.length) return;

    let currentHash = window.location.hash.replace("#", "");

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (!visibleEntries.length) return;

        const activeSection = visibleEntries[0].target as HTMLElement;
        const newHash = activeSection.id;

        if (newHash === "hero") {
          if (currentHash !== "") {
            currentHash = "";
            window.history.replaceState(
              null,
              "",
              window.location.pathname + window.location.search,
            );
          }
          return;
        }

        if (newHash && newHash !== currentHash) {
          currentHash = newHash;
          window.history.replaceState(null, "", `#${newHash}`);
        }
      },
      {
        threshold: 0.1,
        rootMargin: "-80px 0px -10% 0px",
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="App" ref={appRef}>
      <Header />
      <Hero />
      <About />
      <Requirements />
      <WhatWarn />
      <HowGet />
      {/* <WhatGive /> */}
      <Checklist />
      <Footer />
    </div>
  );
}

export default App;
