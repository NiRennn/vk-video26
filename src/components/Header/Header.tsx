import "./Header.scss";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const sendHeaderGoal = (id: string) => {
    if (!window._tmr) return;

    let goal: string | null = null;

    switch (id) {
      case "recomendations":
        goal = "scrollToRecomendations";
        break;
      case "checklist":
        goal = "scrollToChecklist";
        break;
      case "contacts":
        goal = "scrollToContacts";
        break;
      default:
        goal = null;
    }

    if (!goal) return;

    window._tmr.push({
      id: "3718190",
      type: "reachGoal",
      goal,
    });
  };

  const handleScrollTo = (id: string) => {
    sendHeaderGoal(id);

    const el = document.getElementById(id);
    if (!el) return;

    el.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    if (window.history && window.history.pushState) {
      window.history.pushState(null, "", `#${id}`);
    } else {
      window.location.hash = id;
    }

    setIsMenuOpen(false);
  };

  const handleLogoClick = () => {
    const cleanUrl = window.location.pathname + window.location.search;
    window.location.replace(cleanUrl);
  };

  return (
    <header className="Header">
      <nav className="Header__content">
        <picture className="pict" onClick={handleLogoClick}>
          <img
            src="/icons/VK-Video-icon.svg"
            alt=""
            className="Header__content-logo"
          />
        </picture>

        <button
          className={`Header__burger ${isMenuOpen ? "is-open" : ""}`}
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Открыть меню"
        >
          <span className="Header__burger-line" />
          <span className="Header__burger-line" />
          <span className="Header__burger-line third" />
        </button>

        <div className={`Header__menu ${isMenuOpen ? "is-open" : ""}`}>
          <div className="Header__content-mid">
            <button
              className="Header__content-mid-item"
              onClick={() => handleScrollTo("recomendations")}
            >
              Рекомендации
            </button>

            <button
              className="Header__content-mid-item"
              onClick={() => handleScrollTo("checklist")}
            >
              Памятка
            </button>

            <button
              className="Header__content-mid-item"
              onClick={() => handleScrollTo("contacts")}
            >
              Контакты
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
