import "./Career.css";
const roles = [
  [
    "2026 ",
    "Frontend Engineer",
    "SmartLogix",
    "Developed and maintained user interfaces for web applications, ensuring responsive design and optimal performance across devices.",
  ]
];
function Career() {
  return (
    <div className="career page-wrap">
      <header className="page-header">
        <p className="eyebrow">Career archive</p>
        <h1>A career built around people, ideas, and the work between them.</h1>
        <p>
          Each role has strengthened my belief that growth comes from listening
          closely, communicating clearly, and following through.
        </p>
      </header>
      <section className="career-timeline">
        {roles.map(([period, title, company, body]) => (
          <article key={title}>
            <span>{period}</span>
            <div>
              <h2>{title}</h2>
              <h3>{company}</h3>
            </div>
            <p>{body}</p>
          </article>
        ))}
      </section>
      <section className="career-impact">
        <div>
          <p className="eyebrow">Selected impact</p>
          <h2>
            Useful outcomes
            <br />
            over empty activity.
          </h2>
        </div>
        <div className="impact-list">
          <p>
            <b>42%</b> increase in community event attendance
          </p>
          <p>
            <b>3x</b> more organic reach on flagship content
          </p>
          <p>
            <b>18</b> cross-functional launches brought to life
          </p>
        </div>
      </section>
    </div>
  );
}
export default Career;
