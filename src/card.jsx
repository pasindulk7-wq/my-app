function Card({ product, onAdd }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.imageAlt} loading="lazy" />
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <span className="product-category">{product.category}</span>
      </div>
      <div className="product-info">
        <div className="product-title-row">
          <h3>{product.name}</h3>
          <span className="product-price">${product.price}</span>
        </div>
        <p>{product.description}</p>
        <div className="product-bottom">
          <span className="tasting-notes">{product.notes}</span>
          <button className="add-button" type="button" onClick={() => onAdd(product)} aria-label={`Add ${product.name} to your bag`}>
            <span>Add</span><span aria-hidden="true">+</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export default Card;
