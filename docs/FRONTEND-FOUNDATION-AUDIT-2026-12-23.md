# Frontend Foundation Audit — 23 December 2026

## Scope
Read-only audit of the current `foundation/frontend-prototype` branch before the planned Homepage, Student Portal, Company Portal and Admin Portal work. No application UI or behaviour was changed during this audit.

## Verified baseline
- Framework: Next.js 15, React 19, TypeScript.
- Hosting target: static export on GitHub Pages using `basePath: /global-internship-marketplace`.
- Existing routes: `/`, `/student/`, `/company/`, `/admin/`.
- Shared portal layout: `app/components/portal-shell.tsx` and `portal-shell.module.css`.
- Current latest branch commit at audit start: `0c040c832f0bdac51ffbc98f1a75a9a0a15bacdf`.
- The latest Prototype checks and GitHub Pages deployment both completed successfully for that commit.

## Findings to address

### High priority — routing and interaction
1. Homepage contains two links that do not include the configured GitHub Pages base path: the Student workspace CTA uses `/student`, and the Company access footer link uses `/company`. These can leave the deployed project path.
2. Several portal navigation items are in-page placeholder anchors (for example `#saved`, `#profile`, `#team`, `#ads`) rather than implemented pages or working sections.
3. Company Portal's “Create internship” button has no action yet.
4. Student/Company/Admin pages are static demo dashboards; no real account, application, recruitment or admin actions are connected.

### High priority — production safety
1. Admin route is publicly reachable in this frontend prototype. It is a visual demo only and is not a secure Admin area.
2. No authentication, server-side role authorization, database, private file storage, payment processing or audit logging is implemented.
3. Sample names, metrics, companies and internship records are fictional. They must not be represented as live marketplace data.
4. Do not collect or enter real personal information, passwords, OTPs, resumes or identity documents in this prototype.

### Design and responsive foundation
1. `app/globals.css` has two `:root` declarations and several appended theme/section override blocks. This makes the final styling harder to reason about and should be consolidated carefully during the design-system pass.
2. Automatic system theme support is not implemented: no `prefers-color-scheme` rules or shared theme tokens for both modes were found.
3. Portal styling uses a separate set of hard-coded light/dark colours in `portal-shell.module.css`; it does not yet share a complete theme-token system with the homepage.
4. Portal tables use a minimum width with horizontal overflow on small screens. This is a fallback, not a fully optimized mobile table experience.
5. The homepage and portals need a coordinated mobile-first responsive review after the approved visual design and logo/assets are available.

## Recommended implementation order
1. Keep this branch as the only active prototype branch; do not modify `main`.
2. Establish shared design tokens and automatic system-theme support without changing the agreed Findra navy/gold identity.
3. Correct base-path-safe routing and define the portal navigation map.
4. Rebuild the Homepage after the owner supplies the final logo and images.
5. Rework Student and Company portal layouts and implement only clearly labelled prototype interactions.
6. Review the Admin demo and ensure it is not mistaken for a production-secure admin system.
7. Run lint/build checks and verify the GitHub Pages preview after each coherent change.
8. Implement backend authentication, database, tenant isolation, private document storage, payments and AI only in a later approved backend phase.

## Explicitly not changed
- No Homepage redesign or image/logo replacement.
- No portal redesign.
- No authentication, payments, database or AI integration.
- No production deployment, domain purchase, branch merge or `main` changes.

This audit records the current state and work plan; it is not a production security certification.
