import { useEffect, useState } from "react";
import { clients, services, contact } from "./data.js";

const pages = [
  { path: "/", label: "Home" },
  { path: "/services", label: "Services" },
  { path: "/about", label: "About us" },
  { path: "/contact", label: "Contact us" },
];

// Tiny hash router: no server setup needed, works on any static host
function useRoute() {
  const read = () => window.location.hash.replace(/^#/, "") || "/";
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const on = () => { setRoute(read()); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return route;
}

const Link = ({ to, className, children }) => (
  <a href={`#${to}`} className={className}>{children}</a>
);

function Header({ route }) {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [route]);
  return (
    <header className="header">
      <div className="header-row">
        <Link to="/" className="brand"><img src="./logo-full.svg" alt="Rhuwin ADS" /></Link>
        <button className="menu-btn" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      
        <nav className={open ? "nav open" : "nav"} aria-label="Main">
          {pages.map((p) => (
            <Link key={p.path} to={p.path} className={route === p.path ? "active" : ""}>{p.label}</Link>
          ))}
        </nav>
      </div>
        
      <div className="tagline1">
          <div>
          <span className="tagline-voice">Find your brand’s voice</span>
          </div>
          

          
      </div>
      <div className="tagline2">
          <span className="tagline-services">Print / Outdoor / Digital</span>
      </div>
    </header>
  );
}

// The logo mark split into its four tiles; they slide together on load
function MarkAssembly() {
  return (
    <div className="assembly" role="img" aria-label="Rhuwin ADS logo mark">
      {["tl", "tr", "bl", "br"].map((q) => (
        <div key={q} className={`tile ${q}`}><img src="./mark.svg" alt="" /></div>
      ))}
    </div>
  );
}

function Home() {
  return (
    <>  
      <section className="hero">
        <div className="hero-text">
          <h1>ADS SO GOOD, PEOPLE ACTUALLY PAY ATTENTION</h1>
          <p className="lead">
            No fluff. No wasted budget. Just sharp strategy, killer design, and advertising that drives real growth for your business
          </p>
          <div className="cta-row">
            <Link to="/contact" className="btn">Start a project</Link>
            <Link to="/services" className="btn ghost">See what we do</Link>
          </div>
        </div>
        <MarkAssembly />
      </section>

      <section className="section">
        <div className="section-head">
          <h2>What we do</h2>
          <Link to="/services" className="text-link">All services</Link>
        </div>
        <div className="trio">
          {services.slice(0, 3).map((s) => (
            <article key={s.t}><h3>{s.t}</h3><p>{s.d}</p></article>
          ))}
        </div>
      </section>

      <section className="section clients" id="clients">
        <div className="section-head">
          <h2>Brands that trust us</h2>
          <p className="count">{clients.length} clients and counting</p>
        </div>
        <ul className="wall">
          {clients.map((c) => (
            <li key={c.name} className={c.dark ? "dark" : undefined}>
              {c.logo ? (
                <img src={`./clients/${c.logo}.png`} alt={c.name} loading="lazy" />
              ) : (
                <span>{c.name}</span>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="band">
        <h2>Got a brand that deserves more attention?</h2>
        <Link to="/contact" className="btn light">Talk to us</Link>
      </section>
    </>
  );
}

function Services() {
  return (
    <section className="section page">
      <h1>Everything your brand needs to be seen.</h1>
      <p className="lead">One team for the idea, the design and the media plan, so nothing gets lost between agencies.</p>
      <div className="grid">
        {services.map((s) => (
          <article key={s.t}><h3>{s.t}</h3><p>{s.d}</p></article>
        ))}
      </div>
    </section>
  );
}

function About() {
  const steps = [
    ["Listen", "We start with your customers, your competitors and your budget."],
    ["Shape", "One clear idea, then the words, visuals and media plan around it."],
    ["Launch", "Campaigns go live on the channels where your buyers already are."],
    ["Learn", "We read the numbers with you and improve the next round."],
  ];
  return (
    <>
      <section className="section page">
        <h1>An agency built around your growth.</h1>
        <div className="two-col">
          <p>
            Rhuwin ADS is an advertising agency working with {clients.length} brands across
            healthcare, education, retail, food, logistics and industry. Our mark is four
            tiles that fit together, and that is how we work: strategy, design, content and
            media in one room.
          </p>
          <p>
            We keep teams small and conversations direct. You talk to the people who write,
            design and plan your campaign, not to a chain of account managers.
          </p>
        </div>
      </section>
      <section className="section">
        <h2>How a project runs</h2>
        <ol className="steps">
          {steps.map(([t, d], i) => (
            <li key={t}><span>{i + 1}</span><h3>{t}</h3><p>{d}</p></li>
          ))}
        </ol>
      </section>
    </>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  // Static site: the form opens the visitor's email app with the message filled in
  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const body = `${f.get("message")}\n\nFrom: ${f.get("name")}\nPhone: ${f.get("phone")}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent("Project enquiry from " + f.get("name"))}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  return (
    <section className="section page contact">
      <div>
        <h1>Tell us about your brand.</h1>
        <p className="lead">Share a few lines and we will reply within one working day.</p>
        <dl className="details">
          <dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd>
          <dt>Phone</dt><dd><a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a></dd>
          <dt>Visit</dt><dd>{contact.address}</dd>
        </dl>
      </div>
      <form onSubmit={submit}>
        <label>Your name<input name="name" required autoComplete="name" /></label>
        <label>Phone<input name="phone" type="tel" autoComplete="tel" /></label>
        <label>What do you need?<textarea name="message" rows="5" required /></label>
        <button className="btn" type="submit">Send enquiry</button>
        {sent && <p className="note" role="status">Your email app should open with the message ready to send.</p>}
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="foot-brand">
        <span className="plate"><img src="./mark.svg" alt="" /></span>
        <strong>Rhuwin ADS</strong>
      </div>
      <nav aria-label="Footer">
        {pages.map((p) => <Link key={p.path} to={p.path}>{p.label}</Link>)}
      </nav>
      <p>© {new Date().getFullYear()} Rhuwin ADS</p>
    </footer>
  );
}

export default function App() {
  const route = useRoute();
  const View = { "/": Home, "/services": Services, "/about": About, "/contact": Contact }[route] || Home;
  return (
    <>
      <Header route={route} />
      <main><View /></main>
      <Footer />
    </>
  );
}
