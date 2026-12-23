import PortalShell from "../components/portal-shell";
import styles from "../components/portal-shell.module.css";

const links = [
  { label: "Command centre", href: "/admin", active: true },
  { label: "Students", href: "#students", disabled: true },
  { label: "Companies", href: "#companies", disabled: true },
  { label: "Internships", href: "#internships" },
  { label: "Applications", href: "#applications", disabled: true },
  { label: "Advertisements", href: "#advertisements", disabled: true },
  { label: "Support & complaints", href: "#support", disabled: true },
  { label: "AI & integrations", href: "#ai", disabled: true },
  { label: "Security monitoring", href: "#security" },
  { label: "Audit logs", href: "#audit" },
  { label: "Platform settings", href: "#settings", disabled: true }
];

const approvals = [
  { title: "Internship listing review", detail: "Northstar Labs · Technology", tag: "Review queue" },
  { title: "Company verification", detail: "Vertex Analytics · Business profile", tag: "Verification" },
  { title: "Promotion request", detail: "BrightPath Careers · Advertisement", tag: "Ad review" }
];

export default function AdminPortal() {
  return (
    <PortalShell role="Admin" title="Command centre" links={links}>
      <div className={styles.heading}>
        <div>
          <div className={styles.eyebrow}>PRIVATE OPERATIONS AREA</div>
          <h1 className={styles.title}>Admin command centre</h1>
          <p className={styles.subtitle}>A high-level view of platform operations, reviews and system readiness.</p>
        </div>
        <span className={styles.pill}>Prototype preview</span>
      </div>

      <div className={styles.notice}>
        Admin interface concept only. All numbers and activity below are fictional. This route is not protected by authentication yet. Do not use it to manage real users or sensitive information.
      </div>

      <section className={styles.grid4} aria-label="Platform overview">
        <div className={styles.card}><div className={styles.statLabel}>Student accounts</div><div className={styles.statValue}>12,840</div><div className={styles.statHint}>Illustrative total</div></div>
        <div className={styles.card}><div className={styles.statLabel}>Verified companies</div><div className={styles.statValue}>486</div><div className={styles.statHint}>Illustrative total</div></div>
        <div className={styles.card}><div className={styles.statLabel}>Active internships</div><div className={styles.statValue}>1,206</div><div className={styles.statHint}>Sample listings</div></div>
        <div className={styles.card}><div className={styles.statLabel}>Applications</div><div className={styles.statValue}>8,492</div><div className={styles.statHint}>Sample activity</div></div>
      </section>

      <div className={styles.grid2}>
        <section className={styles.card} id="internships">
          <div className={styles.sectionHeadingRow}>
            <div><div className={styles.eyebrow}>NEEDS ATTENTION</div><h2 className={styles.cardTitle}>Review queue</h2></div>
            <span className={styles.pillAmber}>3 sample items</span>
          </div>
          <div className={styles.list}>
            {approvals.map((item) => (
              <div className={styles.listRow} key={item.title}>
                <div className={styles.rowMain}><div className={styles.rowTitle}>{item.title}</div><div className={styles.rowMeta}>{item.detail}</div></div>
                <span className={styles.pillAmber}>{item.tag}</span>
              </div>
            ))}
          </div>
          <p className={styles.muted}>Review and approval actions will be enabled after staff permissions and server-side workflows are implemented.</p>
        </section>

        <section className={styles.card} id="security">
          <div className={styles.eyebrow}>SYSTEM READINESS</div>
          <h2 className={styles.cardTitle}>Security & platform health</h2>
          <div className={styles.healthList}>
            <div><span className={styles.healthDotPending} /><span><strong>Secure authentication</strong><small>Login protection and staff 2FA</small></span><b>Planned</b></div>
            <div><span className={styles.healthDotPending} /><span><strong>Audit logging</strong><small>Administrative activity history</small></span><b>Planned</b></div>
            <div><span className={styles.healthDotPending} /><span><strong>Backups & recovery</strong><small>Scheduled encrypted backups</small></span><b>Planned</b></div>
            <div><span className={styles.healthDotPending} /><span><strong>Monitoring & alerts</strong><small>Service health and incident signals</small></span><b>Planned</b></div>
          </div>
        </section>
      </div>

      <section className={styles.card + " " + styles.adminModules}>
        <div className={styles.eyebrow}>CONTROL AREAS</div>
        <h2 className={styles.cardTitle}>Platform management modules</h2>
        <div className={styles.moduleGrid}>
          <article className={styles.moduleCard} id="students"><span>01</span><strong>People & access</strong><p>Student accounts, company accounts, staff roles and permissions.</p><small>Not connected</small></article>
          <article className={styles.moduleCard} id="companies"><span>02</span><strong>Company verification</strong><p>Review business identity, documents and organisation status.</p><small>Not connected</small></article>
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
