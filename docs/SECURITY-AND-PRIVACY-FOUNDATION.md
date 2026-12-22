# Security and Privacy Foundation

## Current stage

This repository currently contains a frontend-only prototype. The Student, Company and Admin routes use fictional sample data. They do not authenticate users, store personal information, accept resumes, process payments, send email or perform administrative actions.

Do not use this prototype with real student, company, applicant, payment or identity data. Do not enter passwords, OTPs, phone numbers, addresses, resumes or identity documents into demo forms.

## Production security requirements

### Identity and sessions
- Student and Company accounts must verify email ownership with short-lived, single-use OTPs before activation.
- Passwords must be stored only as strong salted password hashes using a modern password-hashing algorithm; never log or email passwords.
- Admin and Staff accounts require MFA, with stronger session controls than ordinary users.
- Use secure, HTTP-only, SameSite cookies; rotate session identifiers after authentication and privilege changes.
- Implement password reset with expiring, single-use tokens and generic responses that do not reveal whether an account exists.

### Authorization and tenant isolation
- Enforce role-based access control on the server for every protected operation; hiding a button or page is not authorization.
- Student, Company, Admin and Staff permissions must be separate.
- A company may access applicant information only for its own internship listings.
- A student may access only their own profile, applications, uploaded documents and notifications.
- Admin access must be audited. Staff permissions must be least-privilege and configurable.
- Admin routes and APIs must not be publicly accessible in production.

### Abuse prevention and monitoring
- Apply rate limits to login, OTP, password reset, registration, search and application endpoints.
- Add login monitoring, suspicious-activity alerts, bot/abuse controls and safe account-recovery paths.
- Risk signals may trigger temporary safeguards and Admin review; automated AI suspicion must not permanently ban an account.
- Validate and normalize all input on the server. Protect against injection, XSS, CSRF, SSRF, IDOR and unsafe file uploads.

### Personal data and files
- Collect only data required for the service. Phone number remains optional.
- Show a clear notice and obtain explicit consent before sharing a student's optional contact details with a company.
- Store resumes and documents in private object storage, never in a public web directory. Use short-lived authorized download links and access logs.
- Encrypt data in transit and at rest; keep secrets in managed environment variables or a secrets manager, never in Git.
- Define retention, account deletion, access-request and incident-response processes before launch.

### Payments and operations
- Use a reputable payment gateway; do not store card details or UPI credentials.
- Verify payment webhooks server-side and make payment operations idempotent.
- Maintain immutable audit records for sensitive admin, staff, payment, refund and listing-approval actions.
- Schedule encrypted backups, offsite copies, integrity checks and restore tests.
- Add security headers, dependency scanning, secret scanning, monitoring and a documented incident-response plan.

## Release gates

A production launch must wait until:
1. Backend authentication and authorization are implemented and independently tested.
2. Tenant isolation and private document access are tested.
3. Security, privacy, retention and incident-response policies are reviewed by the adult project owner and qualified professionals.
4. Payment gateway onboarding and KYC are completed by the adult owner.
5. Backups, restore tests, monitoring and deployment protections are verified.
6. The owner approves the final UI, brand, domain and public launch.

This document is an engineering checklist, not legal advice or a claim that these controls are already active.
