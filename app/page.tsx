"use client";

import { useMemo, useState } from "react";

const internships = [
  {
    company: "Northstar Labs",
    initials: "N",
    tone: "blue",
    role: "Frontend Developer Intern",
    type: "Remote",
    location: "India · Remote",
    duration: "3 months",
    stipend: "₹15,000 / month",
    category: "Technology",
    tags: ["React", "TypeScript", "UI Design"]
  },
  {
    company: "Greenfield Impact",
    initials: "G",
    tone: "green",
    role: "Business Development Intern",
    type: "Hybrid",
    location: "Bengaluru, India",
    duration: "6 months",
    stipend: "Paid",
    category: "Business",
    tags: ["Research", "Communication", "Excel"]
  },
  {
    company: "Pixel & Form",
    initials: "P",
    tone: "purple",
    role: "UI/UX Design Intern",
    type: "On-site",
    location: "Kochi, India",
    duration: "2 months",
    stipend: "₹10,000 / month",
    category: "Design",
    tags: ["Figma", "Prototyping", "Visual Design"]
  }
];

const categories = [
  { icon: "⌘", name: "Technology", count: "1,240 opportunities" },
  { icon: "▤", name: "Business", count: "860 opportunities" },
  { icon: "✳", name: "Design", count: "420 opportunities" },
  { icon: "⌁", name: "Marketing", count: "680 opportunities" },
  { icon: "＋", name: "Engineering", count: "510 opportunities" },
  { icon: "◎", name: "Research", count: "290 opportunities" }
];

export default function Home() {
  const [keyword, setKeyword] = useState("");
  const [workType, setWorkType] = useState("All types");

  const filteredInternships = useMemo(() => {
    const query = keyword.trim().toLowerCase();
    return internships.filter((item) => {
      const matchesQuery =
        !query ||
        [item.role, item.company, item.category, item.location, ...item.tags]
          .join(" ")
          .toLowerCase()
          .includes(query);
      const matchesType = workType === "All types" || item.type === workType;
      return matchesQuery && matchesType;
    });
  }, [keyword, workType]);

  return (
    <main>
      <div className="announcement">
        <span className="announcement-dot" />
        Your next opportunity starts here
        <span className="announcement-arrow">↗</span>
      </div>

      <header className="site-header">
        <a className="brand" href="#" aria-label="Internly home">
          <span className="brand-mark">in</span>
          <span>internly<span className="brand-period">.</span></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a className="active" href="#opportunities">Find internships</a>
          <a href="#categories">Explore fields</a>
          <a href="#how-it-works">How it works</a>
        </nav>
        <div className="header-actions">
          <a className="login-link" href="/student">Student portal</a>
          <a className="button button-dark button-small" href="/company">Company portal <span>↗</span></a>
        </div>
      </header>

      <section className="hero">
        <div className="hero-glow" />
        <div className="hero-content">
          <div className="eyebrow"><span className="eyebrow-star">✳</span> THE START OF SOMETHING BIG</div>
          <h1>Find the work<br />that <span>moves you.</span></h1>
          <p className="hero-copy">
            Real opportunities. Meaningful experience. Your next chapter begins
            with an internship that takes you somewhere.
          </p>

          <div className="search-panel" id="opportunities">
            <label className="search-field">
              <span className="search-icon">⌕</span>
              <input
                value={keyword}
                onChange={(event) => setKeyword(event.target.value)}
                placeholder="Role, skill, company or keyword"
                aria-label="Search internships"
              />
            </label>
            <label className="type-field">
              <span className="field-label">WORK TYPE</span>
              <select value={workType} onChange={(event) => setWorkType(event.target.value)} aria-label="Filter by work type">
                <option>All types</option>
                <option>Remote</option>
                <option>Hybrid</option>
                <option>On-site</option>
              </select>
            </label>
            <a className="button button-lime search-button" href="#featured">Explore roles <span>↗</span></a>
          </div>

          <div className="hero-meta">
            <div className="avatar-stack" aria-hidden="true"><span>A</span><span>M</span><span>J</span><span>+</span></div>
            <span>Built for the next generation of talent</span>
            <span className="meta-divider">·</span>
            <span className="meta-highlight">India first. Worldwide next.</span>
          </div>
        </div>
        <div className="hero-side-note"><span>01</span> FIND YOUR DIRECTION</div>
        <div className="hero-bottom-line"><span>OPPORTUNITY DOESN’T WAIT.</span><span>MAKE YOUR MOVE ↗</span></div>
      </section>

      <section className="trust-strip" aria-label="Marketplace highlights">
        <div><strong>One place.</strong><span>Countless possibilities.</span></div>
        <div className="trust-item"><span className="trust-icon">◎</span><span>Remote & on-site roles</span></div>
        <div className="trust-item"><span className="trust-icon">✳</span><span>Across career fields</span></div>
        <div className="trust-item"><span className="trust-icon">↗</span><span>Made for your next step</span></div>
      </section>

      <section className="section categories-section" id="categories">
        <div className="section-heading">
          <div><div className="eyebrow dark-eyebrow">FIND YOUR SPACE</div><h2>Where do you want<br />to <span>make an impact?</span></h2></div>
          <a className="text-link" href="#featured">Explore all fields <span>↗</span></a>
        </div>
        <div className="category-grid">
          {categories.map((category, index) => (
            <a className="category-card" href="#featured" key={category.name} onClick={() => setKeyword(category.name)}>
              <div className="category-top"><span className="category-icon">{category.icon}</span><span className="category-number">0{index + 1}</span></div>
              <h3>{category.name}</h3>
              <div className="category-bottom"><span>{category.count}</span><span className="round-arrow">↗</span></div>
            </a>
          ))}
        </div>
      </section>

      <section className="section featured-section" id="featured">
        <div className="section-heading featured-heading">
          <div><div className="eyebrow dark-eyebrow">A GOOD PLACE TO START</div><h2>Opportunities worth<br /><span>looking into.</span></h2></div>
          <span className="demo-label">DEMO LISTINGS · SAMPLE DATA</span>
        </div>
        <div className="internship-list">
          {filteredInternships.map((item) => (
            <article className="internship-card" key={item.role}>
              <div className={`company-mark ${item.tone}`}>{item.initials}</div>
              <div className="internship-main">
                <div className="company-name">{item.company}</div>
                <h3>{item.role}</h3>
                <div className="tag-row">{item.tags.map((tag) => <span className="skill-tag" key={tag}>{tag}</span>)}</div>
              </div>
              <div className="internship-details"><span>{item.type} · {item.location}</span><span>{item.duration} · {item.stipend}</span></div>
              <a className="card-arrow" href="#student-portal" aria-label={`View ${item.role}`}>↗</a>
            </article>
          ))}
          {filteredInternships.length === 0 && <div className="empty-state">No sample roles match that search. Try another keyword or work type.</div>}
        </div>
        <p className="sample-note">These are illustrative sample listings for the prototype, not live vacancies.</p>
      </section>

      <section className="portal-preview-section" id="portals">
        <div className="section-heading"><div><div className="eyebrow dark-eyebrow">BUILT FOR EVERY SIDE</div><h2>One platform.<br /><span>Three workspaces.</span></h2></div><span className="demo-label">INTERACTIVE UI PREVIEWS</span></div>
        <div className="portal-preview-grid">
          <a className="portal-preview-card" href="/student"><span className="portal-preview-number">01 / STUDENT</span><strong>Student portal</strong><span>Profile, applications, interviews and saved opportunities.</span><b>Open preview ↗</b></a>
          <a className="portal-preview-card" href="/company"><span className="portal-preview-number">02 / COMPANY</span><strong>Company portal</strong><span>Internship listings, applicants, interviews and hiring workflow.</span><b>Open preview ↗</b></a>
          <a className="portal-preview-card" href="/admin"><span className="portal-preview-number">03 / ADMIN</span><strong>Admin command centre</strong><span>Platform overview, approvals, operations and security planning.</span><b>Open preview ↗</b></a>
        </div>
      </section>

      <section className="how-section" id="how-it-works">
        <div className="how-inner">
          <div><div className="eyebrow">LESS SCROLLING. MORE STARTING.</div><h2>Your next step,<br /><span>made simpler.</span></h2></div>
          <div className="how-steps">
            <div className="how-step"><span>01</span><div><h3>Find your fit</h3><p>Explore opportunities by field, skills and work style.</p></div></div>
            <div className="how-step"><span>02</span><div><h3>Show what you bring</h3><p>Build your profile and apply with confidence.</p></div></div>
            <div className="how-step"><span>03</span><div><h3>Take the next step</h3><p>Keep track of applications and hear what comes next.</p></div></div>
          </div>
        </div>
      </section>

      <section className="cta-section" id="student-portal">
        <div className="cta-orb">✳</div>
        <div className="eyebrow">YOUR FUTURE IS A WORK IN PROGRESS</div>
        <h2>Make room for<br /><span>what’s next.</span></h2>
        <p>Start exploring. Your next opportunity could be closer than you think.</p>
        <a className="button button-lime" href="#opportunities">Explore internships <span>↗</span></a>
        <span className="cta-footnote">Student, Company and Admin portal screens are now available as demo previews.</span>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#"><span className="brand-mark">in</span><span>internly<span className="brand-period">.</span></span></a>
        <span>Opportunity is out there. Go meet it.</span>
        <span>© 2026 Internly · Prototype concept</span>
      </footer>
    </main>
  );
}