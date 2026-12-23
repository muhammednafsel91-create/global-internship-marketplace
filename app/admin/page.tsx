import PortalShell from "../components/portal-shell";
import styles from "../components/portal-shell.module.css";

const links = [
  { label: "Command centre", href: "/admin", active: true },
  { label: "Students", href: "#students", disabled: true },
  { label: "Companies", href: "#companies" },
  { label: "Internships", href: "#internships" },
  { label: "Applications", href: "#applications", disabled: true },
  { label: "Advertisements", href: "#advertisements", disabled: true },
  { label: "Support & complaints", href: "#support", disabled: true },
  { label: "AI & integrations", href: "#ai", disabled: true },
  { label: "Security monitoring", href: "#security" },
  { label: "Audit logs", href: "#audit" },
  { label: "Platform settings", href: "#settings", disabled: true }
];

export default function AdminPortal() {
  return (
    <PortalShell role="Admin" title="Command centre" links={links}>
      <div className={styles.heading}>
        <div>
          <div className={styles.eyebrow}>PRIVATE OPERATIONS AREA</div>
          <h1 className={styles.title}>Admin command centre</h1>
          <p className={styles.subtitle}>Monitor platform activity and review company verification requests.</p>
        </div>
        <span className={styles.pill}>Prototype preview</span>
      </div>

      <div className={styles.notice}>
        Admin interface concept only. All organisations and figures below are fictional. This route has no authentication or access protection. Do not use it to review real company documents or manage real users.
      </div>

      <section className={styles.grid4} aria-label="Platform overview">
        <div className={styles.card}><div className={styles.statLabel}>Verified companies</div><div className={styles.statValue}>486</div><div className={styles.statHint}>Illustrative demo figure</div></div>
        <div className={styles.card}><div className={styles.statLabel}>Pending verification</div><div className={styles.statValue}>12</div><div className={styles.statHint}>Illustrative demo figure</div></div>
        <div className={styles.card}><div className={styles.statLabel}>Rejected requests</div><div className={styles.statValue}>03</div><div className={styles.statHint}>Illustrative demo figure</div></div>
        <div className={styles.card}><div className={styles.statLabel}>Internships awaiting review</div><div className={styles.statValue}>08</div><div className={styles.statHint}>Illustrative demo figure</div></div>
      </section>

      <section className={styles.card} id="companies">
        <div className={styles.sectionHeadingRow}>
          <div><div className={styles.eyebrow}>COMPANY TRUST & SAFETY</div><h2 className={styles.cardTitle}>Company verification queue</h2></div>
          <span className={styles.pillAmber}>12 sample pending</span>
        </div>
        <p className={styles.muted}>Unverified companies must not publish internships or show a verified badge. Admin staff will review the submitted business information before making a decision.</p>
        <div className={styles.list}>
          <div className={styles.listRow}>
            <div className={styles.rowMain}><div className={styles.rowTitle}>Northstar Labs</div><div className={styles.rowMeta}>Technology · Submitted 2 days ago · Demo record</div><div className={styles.rowMeta}>Business identity: Pending · Representative: Pending · Review: Not started</div></div>
            <span className={styles.pillAmber}>Unverified</span>
          </div>
          <div className={styles.listRow}>
            <div className={styles.rowMain}><div className={styles.rowTitle}>Vertex Analytics</div><div className={styles.rowMeta}>Data services · Submitted 1 day ago · Demo record</div><div className={styles.rowMeta}>Business identity: Received · Representative: Pending · Review: In queue</div></div>
            <span className={styles.pillBlue}>Under review</span>
          </div>
          <div className={styles.listRow}>
            <div className={styles.rowMain}><div className={styles.rowTitle}>BrightPath Careers</div><div className={styles.rowMeta}>Career services · Submitted 5 days ago · Demo record</div><div className={styles.rowMeta}>Business identity: Reviewed · Additional information requested</div></div>
            <span className={styles.pillAmber}>Action needed</span>
          </div>
        </div>
        <div className={styles.quickGrid} style={{ marginTop: 14 }}>
          <div className={styles.quick}><strong>1. Check organisation identity</strong><span>Review registration details and ensure the organisation is genuine.</span></div>
          <div className={styles.quick}><strong>2. Confirm representative</strong><span>Check that the applicant is authorised to represent the organisation.</span></div>
          <div className={styles.quick}><strong>3. Record a decision</strong><span>Approve, reject or request more information with a reason.</span></div>
        </div>
        <p className={styles.muted}>Review controls are intentionally inactive in this static preview. Secure document handling, staff permissions, decision reasons and audit history require the backend.</p>
      </section>

      <div className={styles.grid2} style={{ marginTop: 16 }}>
        <section className={styles.card} id="internships">
          <div className={styles.sectionHeadingRow}><div><div className={styles.eyebrow}>CONTENT MODERATION</div><h2 className={styles.cardTitle}>Internship review queue</h2></div><span className={styles.pillAmber}>8 sample items</span></div>
          <div className={styles.list}>
            <div className={styles.listRow}><div className={styles.rowMain}><div className={styles.rowTitle}>Frontend Developer Intern</div><div className={styles.rowMeta}>Northstar Labs · Company verification required first</div></div><span className={styles.pillAmber}>On hold</span></div>
            <div className={styles.listRow}><div className={styles.rowMain}><div className={styles.rowTitle}>Junior Data Analyst</div><div className={styles.rowMeta}>Vertex Analytics · Demo listing</div></div><span className={styles.pillBlue}>Review</span></div>
          </div>
        </section>
        <section className={styles.card} id="security">
          <div className={styles.eyebrow}>SYSTEM READINESS</div>
          <h2 className={styles.cardTitle}>Security & platform health</h2>
          <div className={styles.healthList}>
            <div><span className={styles.healthDotPending} /><span><strong>Secure authentication</strong><small>Admin and staff login protection with 2FA</small></span><b>Planned</b></div>
            <div><span className={styles.healthDotPending} /><span><strong>Role-based permissions</strong><small>Only authorised staff can review companies</small></span><b>Planned</b></div>
            <div><span className={styles.healthDotPending} /><span><strong>Audit logging</strong><small>Record every verification decision</small></span><b>Planned</b></div>
            <div><span className={styles.healthDotPending} /><span><strong>Secure document storage</strong><small>Protected access, retention and deletion</small></span><b>Planned</b></div>
          </div>
        </section>
      </div>

      <section className={styles.card + " " + styles.adminModules} id="internship-controls">
        <div className={styles.eyebrow}>CONTROL AREAS</div>
        <h2 className={styles.cardTitle}>Platform management modules</h2>
        <div className={styles.moduleGrid}>
          <article className={styles.moduleCard} id="students"><span>01</span><strong>People & access</strong><p>Student accounts, company accounts, staff roles and permissions.</p><small>Not connected</small></article>
          <article className={styles.moduleCard}><span>02</span><strong>Company verification</strong><p>Review business identity, authorised representatives and verification status.</p><small>Demo workflow only</small></article>
          <article className={styles.moduleCard} id="applications"><span>03</span><strong>Applications & hiring</strong><p>Marketplace activity, application flow and recruitment oversight.</p><small>Not connected</small></article>
          <article className={styles.moduleCard} id="advertisements"><span>04</span><strong>Advertisements</strong><p>Campaign requests, placements, plans and billing oversight.</p><small>Not connected</small></article>
          <article className={styles.moduleCard} id="support"><span>05</span><strong>Trust & support</strong><p>Complaints, reports, support cases and resolution tracking.</p><small>Not connected</small></article>
          <article className={styles.moduleCard} id="ai"><span>06</span><strong>AI & integrations</strong><p>AI usage, provider connections, service health and cost visibility.</p><small>Not connected</small></article>
          <article className={styles.moduleCard} id="audit"><span>07</span><strong>Audit & security</strong><p>Admin activity history, access monitoring and security events.</p><small>Not connected</small></article>
          <article className={styles.moduleCard} id="settings"><span>08</span><strong>Platform settings</strong><p>Global configuration, maintenance controls and operational policies.</p><small>Not connected</small></article>
        </div>
      </section>
    </PortalShell>
  );
}
