import deepImage from "../assets/Images/OPM_DP.JPG";

const Hero = () => {
  return (
    <section id="home" className="hero">
      <img className="hero-photo" src={deepImage} alt="Illustrated portrait of Deep Parmar" />
      <div className="hero-copy">
        <p className="eyebrow">Regina, Saskatchewan</p>
        <h1>Deep Parmar</h1>
        <p className="hero-role">
          Service Desk Analyst at eHealth Saskatchewan
        </p>
        <p className="hero-summary">
          Computer Science graduate from the University of Regina. I build
          practical web apps and enjoy turning everyday problems into small,
          useful tools.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            View projects
          </a>
          <a className="button button-secondary" href="#contact">
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
