"use client";

import { useMemo, useState } from "react";

const BASE_PATH = "/global-internship-marketplace";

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

function FindraMark({ compact = false }: { compact?: boolean }) {
  return (
    <svg className={compact ? "findra-mark findra-mark-compact" : "findra-mark"} viewBox="0 0 120 112" role="img" aria-label="Findra logo mark">
      <path d="M20 31 58 9 101 25 87 34 59 24 31 39Z" fill="#101D35" />
      <path d="M31 42 59 28 84 38 70 47 53 41 43 47 43 76 29 84Z" fill="#101D35" />
      <path d="M45 53 82 42 91 51 61 61 61 72 82 65 92 74 48 91Z" fill="#101D35" />
      <path d="M12 77C31 95 72 82 105 45" fill="none" stroke="#C6A66B" strokeWidth="7" strokeLinecap="round"/>
      <path d="m101 43 7-9 2 12" fill="none" stroke="#C6A66B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="m96 13 2-7 2 7 7 2-7 2-2 7-2-7-7-2Z" fill="#C6A66B"/>
      <path d="M19 30 58 9 101 25" fill="none" stroke="#101D35" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M24 30v16" stroke="#C6A66B" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="m20 46 4 7 4-7" fill="none" stroke="#C6A66B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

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
        <a className="brand" href={`${BASE_PATH}/`} aria-label="Findra home"><FindraMark compact /><span>Findra</span></a>
        <nav className="main-nav" aria-label="Main navigation">
          <a className="active" href="#opportunities">Find internships</a>
          <a href="#categories">Explore fields</a>
          <a href="#how-it-works">How it works</a>
        </nav>
        <div className="header-actions">
          <a className="button button-outline button-small login-link" href="/global-internship-marketplace/student/"><span aria-hidden="true">↪</span> Student login</a>
          <a className="button button-dark button-small" href="/global-internship-marketplace/company/">For companies <span aria-hidden="true">↗</span></a>
        </div>
      </header>

      <section className="hero">
        <div className="hero-glow" />
        <div className="hero-content">
          <div className="eyebrow"><span className="eyebrow-star">✳</span> POTENTIAL, PUT IN MOTION</div>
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
            <a className="button button-lime search-button" href="#featured"><span aria-hidden="true">⌕</span> Explore roles <span aria-hidden="true">↗</span></a>
          </div>

          <div className="hero-meta">
            <div className="avatar-stack" aria-hidden="true"><span>A</span><span>M</span><span>J</span><span>+</span></div>
            <span>Built for the next generation of talent</span>
            <span className="meta-divider">·</span>
            <span className="meta-highlight">India first. Worldwide next.</span>
          </div>
        </div>
        <div className="hero-visual" aria-label="Illustrative preview of internship opportunities"><div className="hero-visual-orbit"></div><div className="visual-caption">YOUR NEXT CHAPTER</div><div className="visual-main-card"><span className="visual-card-kicker">OPPORTUNITY AWAITS</span><strong>Make your<br/>next move.</strong><span className="visual-card-line"></span><small>Discover · Learn · Grow</small></div><div className="visual-float visual-float-top"><span>✦</span><div><b>Skills in motion</b><small>Build real experience</small></div></div><div className="visual-float visual-float-bottom"><span>↗</span><div><b>Find your direction</b><small>Explore new possibilities</small></div></div></div>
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

      <section className="promotion-section" aria-labelledby="promotion-title">
        <div className="promotion-heading">
          <div><div className="eyebrow dark-eyebrow">DISCOVERED WITH CARE</div><h2 id="promotion-title">A little more <span>visibility.</span></h2><p>Dedicated spaces for internship opportunities and company stories. Every promotion will be reviewed by the Findra team before it appears here.</p></div>
          <span className="promotion-status">ADMIN REVIEW REQUIRED</span>
        </div>
        <div className="promotion-grid">
          <article className="promotion-card promotion-internship">
            <span className="promotion-label">INTERNSHIP SPOTLIGHT</span>
            <div className="promotion-symbol">↗</div>
            <h3>Featured opportunities</h3>
            <p>Approved internship promotions can appear here to help students discover relevant roles.</p>
            <span className="promotion-foot">SAMPLE PLACEMENT · NOT ACTIVE</span>
          </article>
          <article className="promotion-card promotion-company">
            <span className="promotion-label">COMPANY SPOTLIGHT</span>
            <div className="promotion-symbol">✳</div>
            <h3>Meet the companies</h3>
            <p>Approved company promotions can introduce teams, their work and the opportunities they offer.</p>
            <span className="promotion-foot">SAMPLE PLACEMENT · NOT ACTIVE</span>
          </article>
        </div>
      </section>

      <section className="student-first-section" id="student-first">
        <div className="student-first-copy">
          <div className="eyebrow dark-eyebrow">MADE FOR STUDENTS</div>
          <h2>Your internship journey<br /><span>starts here.</span></h2>
          <p>Discover opportunities, build your profile, apply to internships and follow every update from one student workspace.</p>
          <a className="button button-dark" href={`${BASE_PATH}/student/`}>Explore the student workspace <span>↗</span></a>
        </div>
        <div className="student-first-points">
          <div><span>01</span><strong>Discover opportunities</strong><small>Search roles by skills, field and work type.</small></div>
          <div><span>02</span><strong>Apply with your profile</strong><small>Keep your education and experience organised.</small></div>
          <div><span>03</span><strong>Track your progress</strong><small>Follow application statuses and interview invitations.</small></div>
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
        <a className="button button-lime" href="#opportunities"><span aria-hidden="true">⌕</span> Explore internships <span aria-hidden="true">↗</span></a>
        <span className="cta-footnote">Explore opportunities first. Create a student account when you are ready to apply.</span>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#"><FindraMark compact /><span>Findra</span></a>
        <span>Opportunity is out there. Go meet it.</span>
        <a href={`${BASE_PATH}/company/`}>Company access</a><span>© 2026 Findra · Prototype concept</span>
      </footer>
    </main>
  );
}