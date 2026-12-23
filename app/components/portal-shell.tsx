import type { ReactNode } from "react";
import styles from "./portal-shell.module.css";

type PortalLink = { label: string; href: string; active?: boolean; disabled?: boolean };
type Props = { role: string; title: string; links: PortalLink[]; children: ReactNode };

const BASE_PATH = "/global-internship-marketplace";

function withBasePath(href: string) {
  if (href.startsWith("/") && !href.startsWith("//")) {
    return `${BASE_PATH}${href}`;
  }
  return href;
}

export default function PortalShell({ role, title, links, children }: Props) {
  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <a className={styles.brand} href={withBasePath("/")}>Findra<span>.</span></a>
        <div className={styles.workspace}>{role.toUpperCase()} WORKSPACE</div>
        <nav className={styles.nav} aria-label={role + " navigation"}>
          {links.map((link) => link.disabled ? <span key={link.label} className={styles.navDisabled} aria-disabled="true" title="This section is not available yet">{link.label}<small>Coming soon</small></span> : <a key={link.label} className={link.active ? styles.active : ""} href={withBasePath(link.href)}>{link.label}</a>)}
        </nav>
        <div className={styles.sideNote}>Findra workspace<br />Your account activity<br />Opportunities and updates</div>
      </aside>
      <div className={styles.main}>
        <header className={styles.topbar}>
          <span className={styles.crumb}>Workspace / {title}</span>
          <div className={styles.user}><span className={styles.avatar}>{role === "Admin" ? "A" : role === "Company" ? "C" : "S"}</span><span>{role} workspace</span></div>
        </header>
        <main className={styles.content}>{children}</main>
      </div>
    </div>
  );
}
