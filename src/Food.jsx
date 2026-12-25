import { useState } from "react";
import menu from "./data/menu.json";
import Card from "./card.jsx";

const categories = ["All", "Espresso", "Filter", "Cold"];

function Food({ onAdd }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const filteredMenu = activeCategory === "All"
    ? menu
    : menu.filter((item) => item.category === activeCategory);

  return (
    <section className="menu-section" id="menu">
      <div className="section-heading">
        <div>
          <p className="eyebrow"><span className="eyebrow-line" /> Made with a little extra love</p>
          <h2>The good <em>stuff.</em></h2>
        </div>
        <p className="section-intro">Lovely beans. Lovely people.<br />A menu for wherever the day takes you.</p>
      </div>
      <div className="menu-toolbar">
        <div className="category-tabs" role="group" aria-label="Filter coffees by type">
          {categories.map((category) => (
            <button
              className={`category-tab${activeCategory === category ? " active" : ""}`}
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <span className="menu-count">{filteredMenu.length} little favorites</span>
      </div>
      <div className="product-grid">
        {filteredMenu.map((item) => <Card key={item.id} product={item} onAdd={onAdd} />)}
      </div>
      <div className="menu-footnote"><span aria-hidden="true">✳</span> Made fresh, just for you. Oat milk always on us.</div>
    </section>
  );
}

export default Food;
