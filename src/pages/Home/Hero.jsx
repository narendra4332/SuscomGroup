import "./Hero.css";
import BgVideo from "../../assets/Hero-video.mp4";
function Hero() {
  return (
    <>
      

      <section className="hero">
        {/* Background Video */}
        <video
          className="hero-video"
          src={BgVideo}
          autoPlay
          loop
          muted
          playsInline
          aria-label="SUSCOM Group corporate background video"
        />

        {/* HERO CONTENT */}
        <div className="hero-content">
          {/* ✅ ONE H1 ONLY (VERY IMPORTANT) */}
          <h1>SUSCOM Group of Companies</h1>

          <p>
            A diversified Indian organization delivering excellence in
            Engineering, Energy, IT, Infrastructure, Agro Solutions and Social
            Welfare with a vision for sustainable growth.
          </p>

          <div className="buttons">
            <a href="/contact" className="btn btn-primary">
              Contact SUSCOM
            </a>
            <a href="/about" className="btn btn-outline">
              About Our Group
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;
