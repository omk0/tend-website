import "./About.css";

function About() {
  return (
    <section className="about">
      <div className="about-left">
        <h2>Über uns</h2>

        <a>Mehr erfahren →</a>
      </div>

      <div className="about-right">
        <p>
          Wir schaffen wertvollere Immobilien für unsere Kunden, indem wir
          Verträge sichern, Betriebskosten senken und CO2-Emissionen reduzieren.
          Im Kern dreht sich bei Tend alles um intelligente
          Immobiliendienstleistungen.
        </p>
      </div>
    </section>
  );
}

export default About;
