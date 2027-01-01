// bagCount is passed from App; Header only displays it.
function Header({ bagCount }) {
  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="Morrow Coffee home">
        <span className="wordmark-icon" aria-hidden="true">m</span>
        <span>morrow<span className="wordmark-period">.</span><small>COFFEE & COMPANY</small></span>
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        <a href="#menu">The menu</a>
        <a href="#story">Our story</a>
        <a href="#visit">Find us</a>
      </nav>
      {/* aria-label uses a template literal to say "item" or "items". */}
      <a className="bag-link" href="#menu" aria-label={`Your bag, ${bagCount} ${bagCount === 1 ? "item" : "items"}`}>
        <span className="bag-label">Your bag</span>
        {/* aria-live announces when the bag count changes. */}
        <span className="bag-count" aria-live="polite">{bagCount}</span>
      </a>
    </header>
  );
}

export default Header;
