const skills = [
  "JavaScript",
  "React",
  "HTML & CSS",
  "Node.js",
  "MongoDB",
  "Python",
  "Git",
];

const About = () => {
  return (
    <section id="about" className="panel">
      <div className="section-heading">
        <p className="eyebrow">About</p>
        <h2>From campus projects to real support work</h2>
      </div>
      <div className="about-grid">
        <div className="about-copy">
          <p>
            I completed a Bachelor of Science in Computer Science at the
            University of Regina in 2026, after a diploma in Computer
            Engineering from Gujarat Technological University. That mix of
            software and systems still shapes how I work: understand the
            problem, ship something usable, then keep improving it.
          </p>
          <p>
            I currently work as a Service Desk Analyst at eHealth Saskatchewan,
            helping people get unstuck with the tools they rely on every day.
            Outside of that, I keep building with the MERN stack and exploring
            Python for small experiments.
          </p>
        </div>
        <aside className="about-aside">
          <h3>Focus</h3>
          <ul className="skill-list">
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
};

export default About;
