// useState remembers the selected category.
import { useState } from "react";
// menu is the array of coffee objects from the JSON data file.
import menu from "./data/menu.json";
// Card renders one coffee product.
import Card from "./card.jsx";

// These strings must match category values in menu.json.
const categories = ["All", "Espresso", "Filter", "Cold"];

function Food({ onAdd }) {
  // activeCategory begins as "All", so every menu item is shown initially.
  const [activeCategory, setActiveCategory] = useState("All");
  // When "All" is selected, use every item; otherwise filter by category.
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
      {/* Category buttons update activeCategory when clicked. */}
      <div className="menu-toolbar">
        <div className="category-tabs" role="group" aria-label="Filter coffees by type">
          {/* map creates one button for each category string. */}
          {categories.map((category) => (
            <button
              // The active category gets an active CSS class and aria-pressed=true.
              className={`category-tab${activeCategory === category ? " active" : ""}`}
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              // Clicking a button stores that category in React state.
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        {/* filteredMenu.length shows how many items currently match. */}
        <span className="menu-count">{filteredMenu.length} little favorites</span>
      </div>
      {/* map creates one Card component for each filtered menu item. */}
      <div className="product-grid">
        {filteredMenu.map((item) => <Card key={item.id} product={item} onAdd={onAdd} />)}
      </div>
      <div className="menu-footnote"><span aria-hidden="true">✳</span> Made fresh, just for you. Oat milk always on us.</div>
    </section>
  );
}

export default Food;
