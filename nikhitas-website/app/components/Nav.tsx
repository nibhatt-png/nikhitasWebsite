const sections = ["about", "experience", "projects", "contact"];

export default function Nav() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a href="#top" className="site-name">
          nikhita bhatt
        </a>
        <nav className="site-nav" aria-label="Main">
          {sections.map((section) => (
            <a key={section} href={`#${section}`}>
              {section}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
