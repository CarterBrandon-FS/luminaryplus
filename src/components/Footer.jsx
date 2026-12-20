import { Link } from "react-router-dom";
import popcornImg from "../assets/popcorn-footer.png";
import movieLogo from "../assets/movielogo1.png";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-logo">
          {/* Make the logo take you to the homepage */}
          <Link to="/">
            <img src={movieLogo} alt="Luminary+" className="logo-img" />
          </Link>
        </div>

        <div className="footer-links">
          <div className="footer-column">
            <h4>Home</h4>
            <Link to="/">Categories</Link>
            <Link to="/subscriptions">Subscriptions</Link>
            <Link to="/settings">Devices</Link>
            <Link to="/subscriptions">Pricing</Link>
            <Link to="/settings">FAQ</Link>
          </div>

          <div className="footer-column">
            <h4>Movies</h4>
            <Link to="/genres/movie">Genres</Link>
            <Link to="/search?query=popular">Trending</Link>
            <Link to="/search?query=new">New Releases</Link>
            <Link to="/search?query=popular">Popular</Link>
          </div>

          <div className="footer-column">
            <h4>Shows</h4>
            <Link to="/genres/tv">Genres</Link>
            <Link to="/series">Trending</Link>
            <Link to="/series">New Releases</Link>
            <Link to="/kids">Popular</Link>
          </div>

          <div className="footer-column">
            <h4>Kids</h4>
            <Link to="/genres/kids">Genres</Link>
            <Link to="/kids">Popular</Link>
            <Link to="/kids">New Releases</Link>
            <Link to="/kids">Family Favorites</Link>
          </div>

          <div className="footer-column">
            <h4>Support</h4>
            <Link to="/settings">Contact Us</Link>
            <Link to="/refund-policy">Refund Policy</Link>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>2026 Luminary+. All Rights Reserved.</p>
        <div className="footer-legal">
          <Link to="/terms">Terms Of Use</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/cookies">Cookies Policy</Link>
        </div>
      </div>

      <div className="popcorn-border">
        <img src={popcornImg} alt="Popcorn" />
      </div>
    </footer>
  );
}

export default Footer;
