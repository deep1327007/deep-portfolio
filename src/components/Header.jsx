const Header = () => {
  return (
    <header className="site-header">
      <a className="brand" href="#home">
        Deep Parmar
      </a>
      <nav aria-label="Primary">
        <ul>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#projects">Projects</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
