// React's useState hook lets this component remember and update the bag count.
import { useState } from "react";
// These imports load the page sections used below.
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import Food from "./Food.jsx";

function App() {
  // bagCount stores the current number; setBagCount changes it.
  const [bagCount, setBagCount] = useState(0);

  return (
    // A fragment groups multiple elements without adding an extra DOM element.
    <>
      {/* A small top announcement with a link to the visit section. */}
      <div className="announcement">
        <span>Good coffee, good company.</span>
        <a href="#visit">Come say hello <span aria-hidden="true">↗</span></a>
      </div>
      {/* Header receives bagCount so it can display the current total. */}
      <Header bagCount={bagCount} />
      <main>
        {/* Hero section: introduction, call-to-action links, and coffee image. */}
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> Your neighborhood coffee ritual</p>
            <h1>A little pause.<br />A <em>lot</em> of good.</h1>
            <p className="hero-description">
              Thoughtfully sourced coffee, made slowly and served with a smile.
              Your favorite part of the day is waiting.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#menu">Explore the menu <span aria-hidden="true">↗</span></a>
              <a className="text-link" href="#story">Our little story <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-note">
              <div className="avatar-stack" aria-hidden="true"><span>J</span><span>M</span><span>A</span></div>
              <p><strong>Made for your kind of morning.</strong><br />Loved by your neighbors, daily.</p>
            </div>
          </div>
          <div className="hero-visual">
            <img
              className="hero-image"
              src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1400&q=85"
              alt="A freshly poured cup of coffee in a sunlit café"
            />
            <div className="image-stamp" aria-label="Specialty coffee, made with care">
              <span>GOOD THINGS</span>
              <span className="stamp-star" aria-hidden="true">✳</span>
              <span>TAKE TIME</span>
            </div>
            <div className="hero-caption">
              <span className="caption-dot" />
              <span>Small batch. Big-hearted.</span>
            </div>
          </div>
          <a className="scroll-cue" href="#menu"><span>Scroll to sip</span><span aria-hidden="true">↓</span></a>
        </section>

        {/* Values strip uses decorative stars between short value statements. */}
        <section className="values-strip" aria-label="Our values">
          <span>ETHICALLY SOURCED</span><i aria-hidden="true">✳</i>
          <span>ROASTED WITH CARE</span><i aria-hidden="true">✳</i>
          <span>ALWAYS MADE FRESH</span><i aria-hidden="true">✳</i>
          <span>GOOD PEOPLE ONLY</span>
        </section>

        {/* Food handles menu filtering; onAdd increments the bag count in App. */}
        <Food onAdd={() => setBagCount((count) => count + 1)} />

        {/* Story section explains the coffee shop's background. */}
        <section className="story-section" id="story">
          <div className="story-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=85"
              alt="The warm, welcoming interior of a neighborhood coffee shop"
              loading="lazy"
            />
            <span className="story-image-label">A seat saved just for you</span>
          </div>
          <div className="story-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> The Morrow way</p>
            <h2>Not just coffee.<br /><em>A feeling.</em></h2>
            <p>
              Morrow started with a simple idea: make the everyday feel a little
              more special. We work with kind growers, roast in small batches,
              and believe the best cup is the one shared with someone.
            </p>
            <a className="text-link" href="#visit">A little more about us <span aria-hidden="true">↗</span></a>
            <div className="story-signoff"><span className="signoff-mark">m.</span><span>See you in the morning,<br /><strong>The Morrow crew</strong></span></div>
          </div>
        </section>

        {/* Visit section provides location, opening hours, and a map link. */}
        <section className="visit-section" id="visit">
          <div className="visit-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> Your table is waiting</p>
            <h2>Find your<br /><em>slow morning.</em></h2>
            <p>Come as you are. Stay as long as you like.</p>
            <a className="button button-light" href="https://maps.google.com/?q=coffee+shop" target="_blank" rel="noreferrer">
              Find us on the map <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="visit-details">
            <div><span className="detail-label">FIND US</span><p>24 Willow Lane<br />Brooklyn, NY 11222</p></div>
            <div><span className="detail-label">COME BY</span><p>Mon–Fri, 7am–5pm<br />Weekends, 8am–4pm</p></div>
            <div className="visit-coffee-mark" aria-hidden="true">m<span>.</span></div>
          </div>
        </section>
      </main>
      {/* Footer has its own newsletter state and current-year calculation. */}
      <Footer />
    </>
  );
}

export default App;
