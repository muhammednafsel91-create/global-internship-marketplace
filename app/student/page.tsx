import Link from "next/link";
import PortalShell from "../components/portal-shell";
import styles from "../components/portal-shell.module.css";

const links = [
  { label: "Overview", href: "/student", active: true },
  { label: "Find internships", href: "/#opportunities" },
  { label: "My applications", href: "#applications" },
  { label: "Saved internships", href: "#saved", disabled: true },
  { label: "My profile", href: "#profile" },
  { label: "Notifications", href: "#notifications", disabled: true },
  { label: "Help & support", href: "#support", disabled: true }
];

const applications = [
  { role: "Frontend Developer Intern", company: "Northstar Labs", date: "12 Dec 2026", status: "Under review", tone: "blue" },
  { role: "UI/UX Design Intern", company: "Pixel & Form", date: "10 Dec 2026", status: "Interview invited", tone: "blue" },
  { role: "Business Development Intern", company: "Greenfield Impact", date: "08 Dec 2026", status: "Selected", tone: "" }
];

export default function StudentPortal() {
  return (
    <PortalShell role="Student" title="Overview" links={links}>
      <div className={styles.heading}>
        <div>
          <div className={styles.eyebrow}>STUDENT WORKSPACE</div>
          <h1 className={styles.title}>Welcome back, Alex.</h1>
          <p className={styles.subtitle}>Your opportunities, applications and next steps — all in one place.</p>
        </div>
        <Link className={styles.button + " " + styles.buttonLime} href="/#opportunities">Explore internships <span aria-hidden="true">↗</span></Link>
      </div>

      <div className={styles.notice}>
        Preview workspace only. The profile, application history and figures shown here are fictional sample data. Sign-in, applications, uploads and messaging are not connected yet.
      </div>

      <section className={styles.grid4} aria-label="Student activity summary">
        <div className={styles.card}><div className={styles.statLabel}>Applications sent</div><div className={styles.statValue}>08</div><div className={styles.statHint}>Sample activity</div></div>
        <div className={styles.card}><div className={styles.statLabel}>Under review</div><div className={styles.statValue}>04</div><div className={styles.statHint}>Awaiting a response</div></div>
        <div className={styles.card}><div className={styles.statLabel}>Interview invitations</div><div className={styles.statValue}>02</div><div className={styles.statHint}>Next stage</div></div>
        <div className={styles.card}><div className={styles.statLabel}>Saved opportunities</div><div className={styles.statValue}>06</div><div className={styles.statHint}>For later review</div></div>
      </section>

      <div className={styles.grid2}>
        <section className={styles.card} id="applications">
          <div className={styles.sectionHeadingRow}>
            <div><div className={styles.eyebrow}>YOUR ACTIVITY</div><h2 className={styles.cardTitle}>Recent applications</h2></div>
            <span className={styles.pill}>3 sample records</span>
          </div>
          <div className={styles.applicationList}>
            {applications.map((item) => (
              <article className={styles.applicationItem} key={item.role}>
                <div className={styles.applicationMark}>{item.company.charAt(0)}</div>
                <div className={styles.rowMain}>
                  <div className={styles.rowTitle}>{item.role}</div>
                  <div className={styles.rowMeta}>{item.company} · Applied {item.date}</div>
                </div>
                <span className={item.tone ? styles.pillBlue : styles.pill}>{item.status}</span>
              </article>
            ))}
          </div>
          <p className={styles.muted}>Application updates will appear here once the secure application system is connected.</p>
        </section>

        <section className={styles.card} id="profile">
          <div className={styles.eyebrow}>PROFILE STRENGTH</div>
          <h2 className={styles.cardTitle}>Make your profile count</h2>
          <div className={styles.profileScore}><strong>72%</strong><span>Sample completion</span></div>
          <div className={styles.progress} role="progressbar" aria-label="Sample profile completion" aria-valuenow={72} aria-valuemin={0} aria-valuemax={100}><span style={{ width: "72%" }} /></div>
          <div className={styles.profileChecklist}>
            <div><span className={styles.checkDone}>✓</span><span>Basic information</span><b>Added</b></div>
            <div><span className={styles.checkDone}>✓</span><span>Education details</span><b>Added</b></div>
            <div><span className={styles.checkPending}>＋</span><span>Skills and interests</span><b>To add</b></div>
            <div><span className={styles.checkPending}>＋</span><span>Resume</span><b>To add</b></div>
          </div>
        </section>
      </div>

      <section className={styles.card + " " + styles.nextStepsCard} id="notifications">
        <div className={styles.eyebrow}>KEEP MOVING FORWARD</div>
        <h2 className={styles.cardTitle}>Your next steps</h2>
        <div className={styles.quickGrid}>
          <div className={styles.quick}><span className={styles.stepNumber}>01</span><strong>Complete your profile</strong><span>Add your skills, interests and education details.</span></div>
          <div className={styles.quick}><span className={styles.stepNumber}>02</span><strong>Prepare for interviews</strong><span>Keep your introduction and project examples ready.</span></div>
          <div className={styles.quick}><span className={styles.stepNumber}>03</span><strong>Discover new roles</strong><span>Explore internships that match your interests.</span></div>
        </div>
      </section>
    </PortalShell>
  );
}
