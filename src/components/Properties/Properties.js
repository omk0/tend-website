import "./Properties.css";
import useDragSlider from "../../hooks/useDragSlider";

const properties = [
  {
    title: "Büro mit Frequenz",
    price: "CHF 220/m²",
    img: "https://images.unsplash.com/photo-1502005097973-6a7082348e28",
  },

  {
    title: "Claroturm",
    price: "CHF 240/m²",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab",
  },

  {
    title: "Büro beim Bahnhof",
    price: "CHF 180/m²",
    img: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae",
  },

  {
    title: "Office Center",
    price: "CHF 200/m²",
    img: "https://images.unsplash.com/photo-1494526585095-c41746248156",
  },

  {
    title: "Business Park",
    price: "CHF 210/m²",
    img: "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
  },
];

function Properties() {
  const slider = useDragSlider();

  return (
    <section className="properties">
      <div className="container">
        <h2>Immobilienangebote</h2>

        <div
          className="slider"
          ref={slider.trackRef}
          onMouseDown={slider.onMouseDown}
          onMouseLeave={slider.onMouseLeave}
          onMouseUp={slider.onMouseUp}
          onMouseMove={slider.onMouseMove}
          onScroll={slider.onScroll}
        >
          {properties.map((p, i) => (
            <div className="property-card" key={i}>
              <img src={p.img} alt="" />

              <h4>{p.title}</h4>

              <p>{p.price}</p>
            </div>
          ))}
        </div>

        <div className="progress-container">
          <div
            className="progress-bar"
            style={{ width: `${slider.progress}%` }}
          />
        </div>
      </div>
    </section>
  );
}

export default Properties;
