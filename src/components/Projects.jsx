const projects = [
  {
    name: "Product Store",
    summary: "A MERN storefront for browsing products and managing a simple catalog.",
    stack: "MongoDB, Express, React, Node",
  },
  {
    name: "Current Weather",
    summary: "A weather app that pulls live conditions from a public API.",
    stack: "JavaScript, REST APIs",
  },
  {
    name: "Keeper",
    summary: "A notes board for capturing and organizing short ideas.",
    stack: "React",
  },
  {
    name: "To Do Items",
    summary: "A task list for adding, completing, and clearing daily work.",
    stack: "JavaScript",
  },
  {
    name: "Guess The Number",
    summary: "A browser game built around a simple guessing loop and score feedback.",
    stack: "HTML, CSS, JavaScript",
  },
  {
    name: "Tell The Time",
    summary: "A clock experiment focused on readable time display and layout.",
    stack: "HTML, CSS, JavaScript",
  },
  {
    name: "Netflix Home Page",
    summary: "A front-end recreation of a streaming homepage layout.",
    stack: "HTML, CSS",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="panel">
      <div className="section-heading">
        <p className="eyebrow">Projects</p>
        <h2>Selected work</h2>
        <p>A mix of class projects, small web apps, and front-end experiments.</p>
      </div>
      <ul className="project-grid">
        {projects.map((project) => (
          <li key={project.name} className="project-card">
            <h3>{project.name}</h3>
            <p>{project.summary}</p>
            <p className="project-stack">{project.stack}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Projects;
