import "./References.css";
import useDragSlider from "../../hooks/useDragSlider";

const data = [
  {
    title: "Eigentumswohnung Flach",
    type: "Verkauf",
    img: "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6",
  },
  {
    title: "RhyfallTower",
    type: "Verkauf",
    img: "https://images.unsplash.com/photo-1494526585095-c41746248156",
  },
  {
    title: "Uranus Tower",
    type: "Vermietung",
    img: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae",
  },
  {
    title: "Office Center",
    type: "Verkauf",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab",
  },
  {
    title: "Business Park",
    type: "Vermietung",
    img: "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
  },
];

function References() {
  const slider = useDragSlider();

  return (
    <section className="references">
      <div className="container">
        <h2>Referenzen</h2>

        <div
          className="slider"
          ref={slider.trackRef}
          onMouseDown={slider.onMouseDown}
          onMouseLeave={slider.onMouseLeave}
          onMouseUp={slider.onMouseUp}
          onMouseMove={slider.onMouseMove}
          onScroll={slider.onScroll}
        >
          {data.map((item, i) => (
            <div className="ref-card" key={i}>
              <img src={item.img} alt="" />

              <h4>{item.title}</h4>

              <p>{item.type}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="progress-container">
        <div
          className="progress-bar"
          style={{ width: `${slider.progress}%` }}
        />
      </div>
    </section>
  );
}

export default References;
