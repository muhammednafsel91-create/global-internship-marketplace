# Findra — Internship Marketplace

Findra is a platform designed to connect students with internship opportunities and help organisations manage recruitment.

## Main application

The main application is built with Next.js App Router, React and TypeScript. It includes:

- A public internship discovery experience with keyword and work-type filtering
- Student workspace for profile, applications and opportunity activity
- Company workspace for organisation verification and recruitment management
- Admin command centre for verification, moderation and platform oversight
- Responsive layouts for desktop, tablet and mobile devices

## Platform services

The application interface is being prepared for connection to its production services. The following capabilities require the approved backend and service integrations before they can process live information:

- Account registration, sign-in, sessions and role-based access
- Database-backed student, company, internship and application records
- Company verification submissions and Admin decisions
- Internship and interview publishing workflows
- Secure resume and company-document storage
- Notifications, billing, subscriptions and payment processing
- Audit logs, security monitoring, backups and AI integrations

Until these services are connected, the interface does not store or process live account, company, application, payment or document data. Public listings and portal records will remain empty until approved live records are connected.

## Development

Requirements: Node.js 20.9+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Publishing

The primary development branch is `main`. Production service connections and deployment settings must be completed and verified before the platform is opened for live users.
