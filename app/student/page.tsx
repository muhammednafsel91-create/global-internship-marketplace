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

export default function StudentPortal() {
  return (
    <PortalShell role="Student" title="Overview" links={links}>
      <div className={styles.heading}>
        <div>
          <div className={styles.eyebrow}>STUDENT WORKSPACE</div>
          <h1 className={styles.title}>Your next opportunity starts here.</h1>
          <p className={styles.subtitle}>Discover internships, manage your applications and keep your career journey organised.</p>
        </div>
        <Link className={styles.button + " " + styles.buttonLime} href="/#opportunities">Explore internships <span aria-hidden="true">↗</span></Link>
      </div>

      <div className={styles.notice}>
        Your personal workspace. Once you create an account and complete your profile, your saved opportunities, applications and updates will appear here.
      </div>

      <section className={styles.grid4} aria-label="Student activity summary">
        <div className={styles.card}><div className={styles.statLabel}>Applications sent</div><div className={styles.statValue}>—</div><div className={styles.statHint}>No application activity yet</div></div>
        <div className={styles.card}><div className={styles.statLabel}>Under review</div><div className={styles.statValue}>—</div><div className={styles.statHint}>Updates will appear here</div></div>
        <div className={styles.card}><div className={styles.statLabel}>Interview invitations</div><div className={styles.statValue}>—</div><div className={styles.statHint}>Your invitations will appear here</div></div>
        <div className={styles.card}><div className={styles.statLabel}>Saved opportunities</div><div className={styles.statValue}>—</div><div className={styles.statHint}>Save roles to review later</div></div>
      </section>

      <div className={styles.grid2}>
        <section className={styles.card} id="applications">
          <div className={styles.eyebrow}>YOUR ACTIVITY</div>
          <h2 className={styles.cardTitle}>Applications</h2>
          <div className={styles.listRow}>
            <div className={styles.rowMain}>
              <div className={styles.rowTitle}>No applications yet</div>
              <div className={styles.rowMeta}>When you apply for an internship, its progress and status will be shown here.</div>
            </div>
            <span className={styles.pill}>Empty</span>
          </div>
          <p className={styles.muted}>Application tracking will be connected to your account and the live application service.</p>
        </section>

        <section className={styles.card} id="profile">
          <div className={styles.eyebrow}>YOUR PROFILE</div>
          <h2 className={styles.cardTitle}>Build your student profile</h2>
          <p className={styles.subtitle}>A complete profile helps employers understand your education, skills and interests.</p>
          <div className={styles.profileChecklist}>
            <div><span className={styles.checkPending}>＋</span><span>Personal information</span><b>To complete</b></div>
            <div><span className={styles.checkPending}>＋</span><span>Education details</span><b>To complete</b></div>
            <div><span className={styles.checkPending}>＋</span><span>Skills and interests</span><b>To complete</b></div>
            <div><span className={styles.checkPending}>＋</span><span>Resume</span><b>Optional</b></div>
          </div>
          <p className={styles.muted}>Profile editing and secure document uploads will be enabled with account and storage services.</p>
        </section>
      </div>

      <section className={styles.card + " " + styles.nextStepsCard} id="notifications">
        <div className={styles.eyebrow}>GETTING STARTED</div>
        <h2 className={styles.cardTitle}>Your next steps</h2>
        <div className={styles.quickGrid}>
          <div className={styles.quick}><span className={styles.stepNumber}>01</span><strong>Explore opportunities</strong><span>Browse internships by role, skills and work type.</span></div>
          <div className={styles.quick}><span className={styles.stepNumber}>02</span><strong>Prepare your profile</strong><span>Organise your education, skills and experience.</span></div>
          <div className={styles.quick}><span className={styles.stepNumber}>03</span><strong>Track your applications</strong><span>Follow application and interview updates in one place.</span></div>
        </div>
      </section>
    </PortalShell>
  );
}
