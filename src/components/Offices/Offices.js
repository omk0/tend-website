import "./Offices.css";

const offices = [
  {
    title: "Zürich",
    img: "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
  },

  {
    title: "Basel",
    img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
  },

  {
    title: "Bern",
    img: "https://images.unsplash.com/photo-1502005097973-6a7082348e28",
  },

  {
    title: "Lausanne",
    img: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae",
  },

  {
    title: "Luzern",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab",
  },

  {
    title: "Sankt Gallen",
    img: "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6",
  },

  {
    title: "Chiasso",
    img: "https://images.unsplash.com/photo-1494526585095-c41746248156",
  },
];

function Offices() {
  return (
    <section className="offices">
      <h2>7 Büros in der Schweiz</h2>

      <div className="offices-grid">
        {offices.map((office, index) => (
          <div key={index} className="office-card">
            <img src={office.img} alt="" />

            <h3>{office.title}</h3>

            <a>Learn more →</a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Offices;
