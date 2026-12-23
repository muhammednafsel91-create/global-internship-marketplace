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
          <div className={styles.eyebrow}>PLATFORM OPERATIONS</div>
          <h1 className={styles.title}>Admin command centre</h1>
          <p className={styles.subtitle}>Review company verification, moderate opportunities and oversee platform operations.</p>
        </div>
        <span className={styles.pillAmber}>Backend connection required</span>
      </div>

      <div className={styles.notice}>
        This is the Admin workspace structure. It is not yet protected by real Admin authentication or server-side permissions. Do not use this page to process real company information until the secure backend is implemented.
      </div>

      <section className={styles.grid4} aria-label="Platform overview">
        <div className={styles.card}><div className={styles.statLabel}>Verified companies</div><div className={styles.statValue}>—</div><div className={styles.statHint}>Live data not connected</div></div>
        <div className={styles.card}><div className={styles.statLabel}>Pending verification</div><div className={styles.statValue}>—</div><div className={styles.statHint}>Live data not connected</div></div>
        <div className={styles.card}><div className={styles.statLabel}>Rejected requests</div><div className={styles.statValue}>—</div><div className={styles.statHint}>Live data not connected</div></div>
        <div className={styles.card}><div className={styles.statLabel}>Opportunity reviews</div><div className={styles.statValue}>—</div><div className={styles.statHint}>Live data not connected</div></div>
      </section>

      <section className={styles.card} id="companies">
        <div className={styles.sectionHeadingRow}>
          <div><div className={styles.eyebrow}>COMPANY TRUST & SAFETY</div><h2 className={styles.cardTitle}>Company verification queue</h2></div>
          <span className={styles.pill}>No live records</span>
        </div>
        <p className={styles.muted}>Real company applications will appear here after submission. Review the organisation&apos;s business identity and authorised representative before making a decision.</p>
        <div className={styles.listRow}>
          <div className={styles.rowMain}>
            <div className={styles.rowTitle}>No verification requests available</div>
            <div className={styles.rowMeta}>There are no connected company records to review yet.</div>
          </div>
          <span className={styles.pill}>Empty queue</span>
        </div>
        <div className={styles.quickGrid} style={{ marginTop: 14 }}>
          <div className={styles.quick}><strong>Approve</strong><span>Mark a company as verified after the required checks pass.</span></div>
          <div className={styles.quick}><strong>Reject</strong><span>Reject an application with a clear reason recorded for the company.</span></div>
          <div className={styles.quick}><strong>Request more information</strong><span>Ask the company for missing or unclear information before deciding.</span></div>
        </div>
        <p className={styles.muted}>Decisions must be protected by Admin permissions and recorded in an audit log. These controls will be connected to the backend before they are activated.</p>
      </section>

      <div className={styles.grid2} style={{ marginTop: 16 }}>
        <section className={styles.card} id="internships">
          <div className={styles.sectionHeadingRow}><div><div className={styles.eyebrow}>CONTENT MODERATION</div><h2 className={styles.cardTitle}>Internship & interview approvals</h2></div><span className={styles.pill}>No live records</span></div>
          <div className={styles.listRow}><div className={styles.rowMain}><div className={styles.rowTitle}>No opportunities awaiting review</div><div className={styles.rowMeta}>Unverified companies&apos; internship and interview opportunities must receive Admin approval before publication. Verified companies follow the automatic approval rule.</div></div><span className={styles.pill}>Empty queue</span></div>
        </section>
        <section className={styles.card} id="security">
          <div className={styles.eyebrow}>SYSTEM READINESS</div>
          <h2 className={styles.cardTitle}>Security & platform health</h2>
          <div className={styles.healthList}>
            <div><span className={styles.healthDotPending} /><span><strong>Secure authentication</strong><small>Protected Admin and staff sign-in with 2FA support</small></span><b>Required</b></div>
            <div><span className={styles.healthDotPending} /><span><strong>Role-based permissions</strong><small>Only authorised staff can review and decide</small></span><b>Required</b></div>
            <div><span className={styles.healthDotPending} /><span><strong>Audit logging</strong><small>Record every verification and moderation decision</small></span><b>Required</b></div>
            <div><span className={styles.healthDotPending} /><span><strong>Secure document storage</strong><small>Protected access, retention and deletion</small></span><b>Required</b></div>
          </div>
        </section>
      </div>

      <section className={styles.card + " " + styles.adminModules} id="internship-controls">
        <div className={styles.eyebrow}>CONTROL AREAS</div>
        <h2 className={styles.cardTitle}>Platform management modules</h2>
        <div className={styles.moduleGrid}>
          <article className={styles.moduleCard} id="students"><span>01</span><strong>People & access</strong><p>Student accounts, company accounts, staff roles and permissions.</p><small>Backend required</small></article>
          <article className={styles.moduleCard}><span>02</span><strong>Company verification</strong><p>Review business identity, authorised representatives and verification status.</p><small>Backend required</small></article>
          <article className={styles.moduleCard} id="applications"><span>03</span><strong>Applications & hiring</strong><p>Application flow, interview coordination and recruitment oversight.</p><small>Backend required</small></article>
          <article className={styles.moduleCard} id="advertisements"><span>04</span><strong>Advertisements</strong><p>Campaign requests, placements, plans and billing oversight.</p><small>Backend required</small></article>
          <article className={styles.moduleCard} id="support"><span>05</span><strong>Trust & support</strong><p>Complaints, reports, support cases and resolution tracking.</p><small>Backend required</small></article>
          <article className={styles.moduleCard} id="ai"><span>06</span><strong>AI & integrations</strong><p>AI usage, provider connections, service health and cost visibility.</p><small>Integration required</small></article>
          <article className={styles.moduleCard} id="audit"><span>07</span><strong>Audit & security</strong><p>Admin activity history, access monitoring and security events.</p><small>Backend required</small></article>
          <article className={styles.moduleCard} id="settings"><span>08</span><strong>Platform settings</strong><p>Global configuration, maintenance controls and operational policies.</p><small>Backend required</small></article>
        </div>
      </section>
    </PortalShell>
  );
}
