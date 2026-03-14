import "./Testimonials.css";
import useDragSlider from "../../hooks/useDragSlider";

const testimonials = [
  {
    text: "We create more valuable properties for our clients by securing income and reducing operating costs.",
    name: "Robert Hasenmüller",
    company: "Swisscanto REF",
  },

  {
    text: "Tend helps improve property performance and sustainability.",
    name: "Joyce Hunter",
    company: "Swisslife Real Estate",
  },

  {
    text: "The services provided by Tend significantly increased our property value.",
    name: "Thomas Keller",
    company: "UBS Real Estate",
  },
];

function Testimonials() {
  const slider = useDragSlider();

  return (
    <section className="testimonials">
      <div className="container">
        <h2>Was Kund:innen über Tend sagen</h2>

        <div
          className="slider"
          ref={slider.trackRef}
          onMouseDown={slider.onMouseDown}
          onMouseLeave={slider.onMouseLeave}
          onMouseUp={slider.onMouseUp}
          onMouseMove={slider.onMouseMove}
          onScroll={slider.onScroll}
        >
          {testimonials.map((t, i) => (
            <div className="testimonial-card" key={i}>
              <p className="text">{t.text}</p>

              <h4>{t.name}</h4>

              <span>{t.company}</span>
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

export default Testimonials;
