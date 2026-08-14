import "./Skills.css";
const groups = [
  [
    "Frameworks & Tools",
    ["React.js", "JavaScript", "HTML & CSS", "Git & GitHub"],
  ],
  [
    "Communication",
    [
      "Editorial storytelling",
      "Copywriting",
      "Executive messaging",
      "Workshop facilitation",
    ],
  ],
  [
    "Growth",
    [
      "Community strategy",
      "Content systems",
      "Partnerships",
      "Analytics & reporting",
    ],
  ],
];
function Skills() {
  return (
    <div className="skills page-wrap">
      <header className="skills-head">
        <p className="eyebrow">Skills & strengths</p>
        <h1>The thinking, tools, and habits behind my work.</h1>
        <p>
          I balance the zoomed-out view with a strong bias toward craft: seeing
          the larger opportunity, then creating the small details that make it
          real.
        </p>
      </header>
      <section className="skill-groups">
        {groups.map(([title, items], i) => (
          <article key={title}>
            <span>0{i + 1}</span>
            <h2>{title}</h2>
            <ul>
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>
      <section className="skills-approach">
        <p className="eyebrow">How I collaborate</p>
        <p>
          Curious enough to question assumptions. Structured enough to create
          momentum. Generous enough to bring people along.
        </p>
      </section>
    </div>
  );
}
export default Skills;
