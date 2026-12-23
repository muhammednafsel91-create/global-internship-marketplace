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
          <div className={styles.eyebrow}>HIRING WORKSPACE</div>
          <h1 className={styles.title}>Good morning, Northstar.</h1>
          <p className={styles.subtitle}>Manage your organisation profile and prepare your hiring workspace.</p>
        </div>
        <button className={styles.button + " " + styles.buttonLime} type="button" disabled aria-disabled="true" title="Company verification and secure backend are required first">＋ Create internship · Locked</button>
      </div>

      <div className={styles.notice}>
        Demo workspace only. The company and all figures shown here are fictional. Company verification and internship publishing are not connected to a live service.
      </div>

      <section className={styles.card} id="verification" style={{ marginBottom: 18 }}>
        <div className={styles.sectionHeadingRow}>
          <div>
            <div className={styles.eyebrow}>ORGANISATION TRUST STATUS</div>
            <h2 className={styles.cardTitle}>Company verification</h2>
          </div>
          <span className={styles.pillAmber}>Not verified</span>
        </div>
        <p className={styles.subtitle}>Northstar Labs has not completed the platform verification process in this demo.</p>
        <div className={styles.healthList} style={{ marginTop: 12 }}>
          <div><span className={styles.healthDotPending} /><span><strong>Business identity review</strong><small>Company registration details need to be checked.</small></span><b>Pending</b></div>
          <div><span className={styles.healthDotPending} /><span><strong>Authorised representative</strong><small>Representative details need confirmation.</small></span><b>Pending</b></div>
          <div><span className={styles.healthDotPending} /><span><strong>Verification decision</strong><small>Admin review has not been completed.</small></span><b>Pending</b></div>
        </div>
        <p className={styles.muted}>Until verification is approved, the company cannot publish internships or display a verified badge. Actual document submission and review will be added with the secure backend.</p>
      </section>

      <div className={styles.grid4}>
        <div className={styles.card}><div className={styles.statLabel}>Internship listings</div><div className={styles.statValue}>00</div><div className={styles.statHint}>Publishing unavailable</div></div>
        <div className={styles.card}><div className={styles.statLabel}>Applications</div><div className={styles.statValue}>00</div><div className={styles.statHint}>No live applications</div></div>
        <div className={styles.card}><div className={styles.statLabel}>Shortlisted</div><div className={styles.statValue}>00</div><div className={styles.statHint}>No candidate activity</div></div>
        <div className={styles.card}><div className={styles.statLabel}>Interviews</div><div className={styles.statValue}>00</div><div className={styles.statHint}>No interviews scheduled</div></div>
      </div>

      <div className={styles.grid2}>
        <section className={styles.card} id="internships">
          <h2 className={styles.cardTitle}>Internship listings</h2>
          <p className={styles.muted}>Your listings will appear here after company verification and once the internship management service is connected.</p>
          <div className={styles.listRow}><div className={styles.rowMain}><div className={styles.rowTitle}>No published internships</div><div className={styles.rowMeta}>Complete company verification to unlock publishing.</div></div><span className={styles.pillAmber}>Locked</span></div>
        </section>
        <section className={styles.card} id="applications">
          <h2 className={styles.cardTitle}>Applications</h2>
          <p className={styles.muted}>Applications will be available here when approved internships receive student applications.</p>
          <div className={styles.listRow}><div className={styles.rowMain}><div className={styles.rowTitle}>No applications yet</div><div className={styles.rowMeta}>Candidate information is not stored in this prototype.</div></div><span className={styles.pill}>Empty</span></div>
        </section>
      </div>

      <section className={styles.card} style={{ marginTop: 16 }} id="interviews">
        <h2 className={styles.cardTitle}>Next steps</h2>
        <div className={styles.quickGrid}>
          <div className={styles.quick}><strong>1. Complete company profile</strong><span>Provide organisation information through the future secure portal.</span></div>
          <div className={styles.quick}><strong>2. Submit verification</strong><span>Send required business evidence for Admin review.</span></div>
          <div className={styles.quick}><strong>3. Publish internships</strong><span>Available after company verification and listing approval.</span></div>
        </div>
      </section>
    </PortalShell>
  );
}
