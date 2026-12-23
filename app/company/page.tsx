import Link from "next/link";
import PortalShell from "../components/portal-shell";
import styles from "../components/portal-shell.module.css";

const links = [
  { label: "Overview", href: "/company", active: true },
  { label: "My internships", href: "#internships" },
  { label: "Applications", href: "#applications" },
  { label: "Interviews", href: "#interviews" },
  { label: "Company verification", href: "#verification" },
  { label: "Company profile", href: "#profile" },
  { label: "Team access", href: "#team", disabled: true },
  { label: "Notifications", href: "#notifications", disabled: true }
];

export default function CompanyPortal() {
  return (
    <PortalShell role="Company" title="Overview" links={links}>
      <div className={styles.heading}>
        <div>
          <div className={styles.eyebrow}>COMPANY WORKSPACE</div>
          <h1 className={styles.title}>Welcome to your hiring workspace.</h1>
          <p className={styles.subtitle}>Set up your organisation, complete verification and manage your recruitment activity.</p>
        </div>
        <button className={styles.button + " " + styles.buttonLime} type="button" disabled aria-disabled="true" title="Complete company verification and connect the secure hiring service first">＋ Create internship · Verification required</button>
      </div>

      <div className={styles.notice}>
        This workspace is designed for your organisation's real profile, vacancies and candidate activity. No sample company identity or fabricated recruitment records are displayed.
      </div>

      <section className={styles.card} id="verification" style={{ marginBottom: 18 }}>
        <div className={styles.sectionHeadingRow}>
          <div>
            <div className={styles.eyebrow}>ORGANISATION TRUST STATUS</div>
            <h2 className={styles.cardTitle}>Company verification</h2>
          </div>
          <span className={styles.pillAmber}>Not submitted</span>
        </div>
        <p className={styles.subtitle}>Complete your organisation profile and submit the required business information for Admin review.</p>
        <div className={styles.healthList} style={{ marginTop: 12 }}>
          <div><span className={styles.healthDotPending} /><span><strong>Business identity</strong><small>Company registration and official business details.</small></span><b>Required</b></div>
          <div><span className={styles.healthDotPending} /><span><strong>Authorised representative</strong><small>Details of the person authorised to represent the company.</small></span><b>Required</b></div>
          <div><span className={styles.healthDotPending} /><span><strong>Admin decision</strong><small>Verification is completed only after an Admin decision.</small></span><b>Awaiting submission</b></div>
        </div>
        <p className={styles.muted}>After submission, the status will move to Pending Admin Approval. Admin may approve, reject or request more information. Verification status cannot be changed by the company itself.</p>
        <p className={styles.muted}>Secure company details and evidence submission will be enabled after the backend and protected document storage are connected.</p>
      </section>

      <section className={styles.grid4} aria-label="Company activity summary">
        <div className={styles.card}><div className={styles.statLabel}>Internship listings</div><div className={styles.statValue}>—</div><div className={styles.statHint}>No listings created</div></div>
        <div className={styles.card}><div className={styles.statLabel}>Applications</div><div className={styles.statValue}>—</div><div className={styles.statHint}>No candidate activity</div></div>
        <div className={styles.card}><div className={styles.statLabel}>Shortlisted</div><div className={styles.statValue}>—</div><div className={styles.statHint}>No shortlist activity</div></div>
        <div className={styles.card}><div className={styles.statLabel}>Interviews</div><div className={styles.statValue}>—</div><div className={styles.statHint}>No interviews scheduled</div></div>
      </section>

      <div className={styles.grid2} style={{ marginTop: 16 }}>
        <section className={styles.card} id="internships">
          <h2 className={styles.cardTitle}>Internship listings</h2>
          <p className={styles.muted}>Create and manage internship opportunities from your verified company account.</p>
          <div className={styles.listRow}><div className={styles.rowMain}><div className={styles.rowTitle}>No internships created</div><div className={styles.rowMeta}>Verified companies can use the standard publishing flow. Unverified companies' submissions require Admin approval before publication.</div></div><span className={styles.pillAmber}>Not available yet</span></div>
        </section>
        <section className={styles.card} id="applications">
          <h2 className={styles.cardTitle}>Candidate applications</h2>
          <p className={styles.muted}>Applications for your published opportunities will appear here.</p>
          <div className={styles.listRow}><div className={styles.rowMain}><div className={styles.rowTitle}>No applications received</div><div className={styles.rowMeta}>Candidate information will only appear when students apply through the platform.</div></div><span className={styles.pill}>Empty</span></div>
        </section>
      </div>

      <section className={styles.card} style={{ marginTop: 16 }} id="interviews">
        <h2 className={styles.cardTitle}>Hiring workflow</h2>
        <div className={styles.quickGrid}>
          <div className={styles.quick}><strong>1. Set up your company</strong><span>Add accurate organisation details and an authorised representative.</span></div>
          <div className={styles.quick}><strong>2. Complete verification</strong><span>Submit business information for Admin review and respond to any requests.</span></div>
          <div className={styles.quick}><strong>3. Recruit transparently</strong><span>Publish opportunities and manage applications and interviews under the approval rules.</span></div>
        </div>
      </section>
    </PortalShell>
  );
}
