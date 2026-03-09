const navItems = ['Home', 'About Us', 'Clients', 'Projects', 'Contact Us']

function App() {
  return (
    <div className="hero-page">
      <header className="top-nav">
        <div className="brand">GALACON</div>
        <nav>
          <ul className="nav-links">
            {navItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </nav>
        <button className="book-btn">Book Us</button>
      </header>

      <div className="socials" aria-label="social links">
        <span>◉</span>
        <span>◉</span>
        <span>◉</span>
      </div>

      <main className="hero-content">
        <h1>
          Building Smarter, Longer Lasting
          <br />
          Structures with
        </h1>

        <div className="logo-strip">GALACON</div>

        <p>Our Goal then &amp; now is to provide quality on Time Projects</p>

        <div className="cta-row">
          <button>About Us →</button>
          <button>Get in Touch</button>
        </div>
      </main>
    </div>
  )
}

export default App
