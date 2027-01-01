// useState controls whether the newsletter form was submitted.
import { useState } from "react";

// This calculation runs once when the module loads.
const currentYear = new Date().getFullYear();

function Footer() {
  // subscribed starts false, then becomes true after form submission.
  const [subscribed, setSubscribed] = useState(false);

  // preventDefault stops the browser from refreshing the page.
  function handleSubscribe(event) {
    event.preventDefault();
    // Change state so the form displays its submitted/thanks state.
    setSubscribed(true);
  }

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a className="wordmark footer-wordmark" href="#home" aria-label="Morrow Coffee home">
            <span className="wordmark-icon" aria-hidden="true">m</span>
            <span>morrow<span className="wordmark-period">.</span><small>COFFEE & COMPANY</small></span>
          </a>
          <p>A good cup can change the whole shape of a day.</p>
        </div>
        <div className="newsletter">
          <label htmlFor="newsletter-email">A little good in your inbox.</label>
          <p>New beans, café notes, and the occasional love letter.</p>
          {/* The form is controlled by subscribed; submitted inputs become disabled. */}
          <form onSubmit={handleSubscribe}>
            <input id="newsletter-email" type="email" placeholder="Your email address" required disabled={subscribed} />
            <button type="submit" aria-label="Subscribe to the Morrow newsletter" disabled={subscribed}>
              {/* A ternary chooses the button text from the subscribed state. */}
              {subscribed ? "Thanks for your interest" : "Count me in ↗"}
            </button>
          </form>
          {/* aria-live announces the status to screen readers. */}
          <span className="newsletter-status" aria-live="polite">{subscribed ? "Thanks — connect a newsletter service to enable signups." : ""}</span>
        </div>
        <div className="footer-social">
          <span className="detail-label">FOLLOW ALONG</span>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram ↗</a>
          <a href="https://pinterest.com" target="_blank" rel="noreferrer">Pinterest ↗</a>
        </div>
      </div>
      <div className="footer-bottom">
        {/* currentYear is inserted into the copyright text. */}
        <span>© {currentYear} Morrow Coffee & Company</span>
        <span>Made slowly, with love <span aria-hidden="true">♥</span></span>
        <a href="#home">Back to the top ↑</a>
      </div>
    </footer>
  );
}

export default Footer;
