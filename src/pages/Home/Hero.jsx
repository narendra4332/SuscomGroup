import "./Hero.css";
import BgVideo from "../../assets/Hero-video.mp4";

function Hero() {
  return (
    <section className="hero">
      {/* Background Video */}
      <video
        className="hero-video"
        src={BgVideo}
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Content */}
      <div className="hero-content">
        <h2>The SUSCOM Group of Companies & Associates</h2>

        <p>
          Suscom Group is a pioneering organization that does not focus solely
          on profit we are also deeply committed to social welfare, innovation,
          and spiritual growth.
        </p>

        <div className="buttons">
          <a href="#contact" className="btn btn-primary">
            Get in Touch
          </a>
          <a href="#services" className="btn btn-outline">
            Our Services
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
