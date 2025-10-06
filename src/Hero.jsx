import heroImg from "./assets/hero.svg";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero center">
        <div className="hero-title">
          <h1>Contentful CMS</h1>
          <p>
            Contentful is a headless CMS that makes it easy to manage content
            for websites and applications. It provides a user-friendly interface
            for creating, editing, and organizing content, as well as powerful
            APIs for delivering that content to any platform or device.
          </p>
        </div>
        <div className="img-container">
          <img src={heroImg} alt="women and the browser" className="img" />
        </div>
      </div>
    </section>
  );
};
export default Hero;
