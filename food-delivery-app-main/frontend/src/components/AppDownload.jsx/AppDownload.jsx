import "./AppDownload.css";
import { assets } from "../../assets/assets";

const AppDownload = () => {
  return (
    <section className="app-download" id="app-download">
      <div className="app-download-copy">
        <span className="app-download-eyebrow">GOOD FOOD, ON THE GO</span>
        <h2>Your favourites, a tap away.</h2>
        <p>
          Order the dishes you love and enjoy a smoother way to get them
          delivered.
        </p>
      </div>
      <div className="app-download-platforms" aria-label="Download the Tomato app">
        <div className="app-download-badge">
          <img src={assets.play_store} alt="Get it on Google Play" />
        </div>
        <div className="app-download-badge">
          <img src={assets.app_store} alt="Download on the App Store" />
        </div>
      </div>
    </section>
  );
};

export default AppDownload;
