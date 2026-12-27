const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/deep1327007" },
  { label: "GitHub", href: "https://github.com/deep1327007" },
  { label: "X", href: "https://x.com/Deep13270007" },
];

const Contact = () => {
  return (
    <section id="contact" className="panel contact-panel">
      <div className="section-heading">
        <p className="eyebrow">Contact</p>
        <h2>Let’s connect</h2>
        <p>The fastest way to reach me is through LinkedIn or GitHub.</p>
      </div>
      <ul className="contact-list">
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Contact;
