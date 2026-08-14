import { Link } from "react-router-dom";
import portrait from "../../assets/pro.jpeg";
import "./Home.css";
function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="page-wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Personal brand &amp; career growth</p>
            <h1>I turn ambitious work into a story people remember.</h1>
            <p className="hero-lede">
              I'm Nikhitha, a marketing and community professional focused on
              helping thoughtful teams earn attention, build trust, and move
              ideas forward.
            </p>
            <div className="hero-actions">
              <Link className="button-primary" to="/contact">
                Start a conversation
              </Link>
              <Link className="text-link" to="/career">
                Explore my career <span>→</span>
              </Link>
            </div>
            <div className="hero-proof">
              <span>
                <b>5+</b> years of growth work
              </span>
              <span>
                <b>30k+</b> people reached
              </span>
            </div>
          </div>
          <div className="portrait-frame">
            <img src={portrait} alt="Nikhitha at work" />
            <div className="portrait-note">
              <span>Currently</span>
              <strong>
                Creating momentum
                <br />
                through connection.
              </strong>
            </div>
          </div>
        </div>
      </section>
      <section className="home-intro">
        <div className="page-wrap intro-grid">
          <p className="eyebrow">What I bring</p>
          <p className="intro-statement">
            Strategy with a human pulse. I connect audience insight, sharp
            positioning, and thoughtful execution to create work that has
            somewhere to go.
          </p>
          <Link className="button-secondary" to="/skills">
            View my toolkit
          </Link>
        </div>
      </section>
      <section className="featured-work">
        <div className="page-wrap">
          <div className="section-heading">
            <p className="eyebrow">A few ways I work</p>
            <h2>Making professional growth feel more intentional.</h2>
          </div>
          <div className="work-grid">
            <article>
              <span>01</span>
              <h3>Brand narrative</h3>
              <p>
                Clear messages and a point of view people can recognize and
                rally behind.
              </p>
            </article>
            <article>
              <span>02</span>
              <h3>Community building</h3>
              <p>
                Relationships that turn one-time attention into meaningful
                participation.
              </p>
            </article>
            <article>
              <span>03</span>
              <h3>Career clarity</h3>
              <p>
                Practical guidance for showing up with confidence at every next
                step.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
export default Home;
