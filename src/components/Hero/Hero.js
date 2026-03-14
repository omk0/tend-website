import { useState } from "react";
import "./Hero.css";

export default function Hero() {
  const [active, setActive] = useState(1);

  const panels = [
    {
      title: "Wir füllen Ihre Immobilie mit Leben",
      subtitle: "Wiedervermietung →",
      video:
        "https://cdn.pixabay.com/video/2024/03/10/203678-922748476_small.mp4",
    },
    {
      title: "Komfort, weniger CO₂ und tiefe Jahreskosten Hand in Hand",
      subtitle: "Energiekonzeption",
      video:
        "https://ak.picdn.net/shutterstock/videos/1106766865/preview/stock-footage-timelapse-of-a-large-construction-site-with-many-cranes-working-over-buildings.mp4",
    },
    {
      title: "Gesicherte Betriebskosten dank guter Performance",
      subtitle: "Prozessoptimierung",
      video:
        "https://cdn.pixabay.com/video/2024/03/10/203678-922748476_small.mp4",
    },
  ];

  return (
    <section className="hero">
      <div className="hero-left">
        <h1>
          Intelligente
          <br />
          Immobilien-
          <br />
          Dienstleistungen
        </h1>

        <p>Wir steigern den Wert Ihrer Immobilien und sichern Ihre Erträge.</p>

        <a className="hero-link">Leistungen →</a>
      </div>

      <div className="hero-right">
        {panels.map((panel, i) => (
          <div
            key={i}
            className={`hero-panel ${active === i ? "active" : ""}`}
            onClick={() => setActive(i)}
          >
            <video src={panel.video} autoPlay loop muted playsInline />

            <div className="panel-content">
              <p>{panel.title}</p>

              <span>{panel.subtitle}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
