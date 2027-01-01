// Card receives one product object and the onAdd function from Food.
function Card({ product, onAdd }) {
  return (
    <article className="product-card">
      {/* The image source and alt text come from the product object. */}
      <div className="product-image-wrap">
        <img src={product.image} alt={product.imageAlt} loading="lazy" />
        {/* badge is optional; && means this element is rendered only when truthy. */}
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <span className="product-category">{product.category}</span>
      </div>
      <div className="product-info">
        {/* Product values are inserted with JSX curly braces. */}
        <div className="product-title-row">
          <h3>{product.name}</h3>
          <span className="product-price">${product.price}</span>
        </div>
        <p>{product.description}</p>
        <div className="product-bottom">
          <span className="tasting-notes">{product.notes}</span>
          {/* Clicking calls onAdd with this card's product object. */}
          <button className="add-button" type="button" onClick={() => onAdd(product)} aria-label={`Add ${product.name} to your bag`}>
            <span>Add</span><span aria-hidden="true">+</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export default Card;
