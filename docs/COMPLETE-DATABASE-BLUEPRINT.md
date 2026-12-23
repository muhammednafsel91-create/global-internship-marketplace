# Findra — Complete Database Blueprint

**Status:** Planning document — not yet connected to a live database  
**Platform:** Findra internship marketplace  
**Repository:** `muhammednafsel91-create/global-internship-marketplace`  
**Prepared:** 24 December 2026

> This document defines the proposed data model and security boundaries. It does not create a database, provision an account, enable authentication, or make the current website production-secure. The adult project owner must review and approve the design before a live service is provisioned. Legal, payment, privacy, and data-retention decisions require appropriate professional review.

## 1. Goals and confirmed business rules

The database must support the Student, Company, and Admin portals without inventing users, companies, internships, applications, or statistics.

Confirmed rules:

- Student registration and login are free.
- Students pay a monthly subscription for the paid platform access defined by the project owner. Final price, trial, renewal, tax, and cancellation terms are still to be approved.
- Company registration is free.
- There is no per-application fee.
- Companies cannot verify themselves. Only authorized Admin/Staff roles can decide company verification.
- Verified companies' eligible internship/interview posts may be published automatically under the approved policy.
- Posts from unverified companies require an Admin decision before public listing.
- Company verification and individual opportunity moderation are separate workflows.
- Students can browse published opportunities, apply, save opportunities, and track their own applications.
- A company can access applicants only for its own opportunities, subject to the approved privacy policy and student consent.
- Public visitors can see only published public opportunity information.
- No passwords, OTPs, payment-card numbers, CV files, identity documents, or other sensitive personal data may be stored in public website code or public Git history.
- No real personal information should be entered into the current frontend until authentication, backend authorization, and private storage have been implemented and tested.

## 2. Recommended architecture

Use Supabase as the proposed initial backend:

- **PostgreSQL:** relational database.
- **Supabase Auth:** identity and session management.
- **Supabase Storage:** private CV and verification-document storage.
- **Row Level Security (RLS):** database-enforced access boundaries.
- **Edge Functions / trusted server API:** privileged operations, payment webhooks, email dispatch, moderation actions, and secret-bearing integrations.

The current GitHub Pages static export can continue serving the frontend, but it cannot safely host private server-side secrets or trusted server logic. A secure backend function/API is required for privileged actions. Never put a Supabase service-role key, payment secret, AI provider key, or webhook secret in client-side code, `.env` files committed to Git, or public build output.

The adult project owner should own the Supabase organization/project and billing relationship. Do not send passwords, secret keys, or payment details through chat.

## 3. Data domains and proposed tables

Use UUID primary keys, `created_at` and `updated_at` timestamps where appropriate, foreign keys, and explicit status values. Prefer soft deactivation for business records where an audit trail is needed; use a reviewed deletion/anonymisation process for personal data.

### A. Identity, access, and profiles

| Table | Purpose and key fields |
|---|---|
| `profiles` | One application profile per Auth user: `id` (same UUID as auth user), `display_name`, `account_status`, `created_at`, `updated_at`. Keep only fields needed by the service. |
| `user_roles` | Role assignments: `id`, `user_id`, `role` (student, company_member, support_staff, moderator, admin, owner), `assigned_by`, `created_at`, `revoked_at`. Role changes are privileged and audited. |
| `student_profiles` | Student-specific information: `user_id`, `education_level`, `institution_name`, `field_of_study`, `graduation_year`, `skills` (structured list), `profile_visibility`. Add contact details only if required and approved. |
| `company_members` | Link users to companies: `id`, `company_id`, `user_id`, `membership_role`, `status`, `invited_by`, `created_at`. |
| `user_consents` | Granular consent records: `id`, `user_id`, `consent_type`, `policy_version_id`, `accepted`, `captured_at`, `withdrawn_at`, `capture_context`. Do not store unnecessary device fingerprints. |

Authentication credentials remain in Supabase Auth; do not create a separate password table.

### B. Companies and verification

| Table | Purpose and key fields |
|---|---|
| `companies` | Organisation profile: `id`, `legal_name`, `display_name`, `website_url`, `business_email`, `country`, `address` (only as necessary), `description`, `status`, `created_by`, timestamps. |
| `company_verification_submissions` | Each submitted review: `id`, `company_id`, `submitted_by`, `status`, `submitted_at`, `reviewed_by`, `reviewed_at`, `decision_reason`, `requested_information`. |
| `company_verification_documents` | Private file metadata only: `id`, `submission_id`, `storage_object_path`, `document_type`, `uploaded_by`, `uploaded_at`, `review_status`. Actual files stay in a private bucket. |
| `company_verification_events` | Append-only decision history: `id`, `submission_id`, `actor_user_id`, `event_type`, `reason`, `created_at`. |

Company verification states: `not_submitted`, `incomplete`, `pending_review`, `verified`, `rejected`, `more_information_required`, `suspended`.

Only an authorized Admin/Staff permission can change a verification decision. Company users may submit information and respond to requests but cannot set their own status to verified.

### C. Opportunities and moderation

| Table | Purpose and key fields |
|---|---|
| `opportunities` | Internship/interview listing: `id`, `company_id`, `created_by`, `opportunity_type`, `title`, `description`, `location_type`, `location_text`, `work_mode`, `duration`, `eligibility`, `application_deadline`, `status`, `published_at`, timestamps. |
| `opportunity_moderation_reviews` | Separate review queue: `id`, `opportunity_id`, `review_status`, `reviewed_by`, `reviewed_at`, `decision_reason`, `requested_information`. |
| `opportunity_events` | Append-only lifecycle history: `id`, `opportunity_id`, `actor_user_id`, `event_type`, `details`, `created_at`. |
| `saved_opportunities` | Student bookmarks: `student_user_id`, `opportunity_id`, `created_at`; unique pair constraint. |

Opportunity states should distinguish draft, submitted, pending review, published, changes requested, rejected, closed, and archived. Do not treat a company being verified as equivalent to every opportunity being published; apply the approved publication rule and retain moderation/reporting controls.

**Publication rule:**
1. A verified company submits an eligible opportunity: it can proceed to automatic publication according to the approved posting policy.
2. An unverified company submits an opportunity: it stays non-public until Admin approves it.
3. A rejected, suspended, closed, or archived opportunity is never shown in public search.
4. Company verification decisions and opportunity moderation decisions are recorded independently.

### D. Applications and recruitment

| Table | Purpose and key fields |
|---|---|
| `applications` | `id`, `opportunity_id`, `student_user_id`, `status`, `cover_note` (optional), `submitted_at`, `withdrawn_at`, timestamps. Unique student/opportunity pair unless the owner approves re-application rules. |
| `application_status_events` | `id`, `application_id`, `changed_by`, `old_status`, `new_status`, `note`, `created_at`. |
| `interviews` | `id`, `application_id`, `scheduled_at`, `timezone`, `meeting_method`, `meeting_reference` (private), `status`, `created_by`. |
| `application_attachments` | Private metadata: `id`, `application_id`, `storage_object_path`, `file_type`, `uploaded_by`, `created_at`. |

Suggested application statuses: submitted, under_review, shortlisted, interview, selected, rejected, withdrawn. Final values and allowed transitions must be approved. A company may read applications only for its own opportunities. Students may read their own applications and status history.

### E. Subscriptions and payments

| Table | Purpose and key fields |
|---|---|
| `subscription_plans` | Admin-managed plan definitions: `id`, `name`, `billing_interval`, `price_minor_units`, `currency`, `features`, `is_active`, effective dates. |
| `student_subscriptions` | `id`, `student_user_id`, `plan_id`, `provider`, `provider_customer_ref`, `provider_subscription_ref`, `status`, `current_period_start`, `current_period_end`, `cancel_at_period_end`. |
| `payment_transactions` | `id`, `user_id`, `subscription_id`, `provider`, `provider_payment_ref`, `amount_minor_units`, `currency`, `status`, `paid_at`, `failure_code`. |
| `payment_webhook_events` | `id`, `provider`, `provider_event_ref`, `event_type`, `received_at`, `processing_status`, `processed_at`. Store only the minimum payload needed, with secrets and unnecessary personal data removed. |

Do not store card numbers, CVV, UPI PINs, banking passwords, or OTPs. Use a reputable payment provider's hosted checkout/tokenised flow and verify signed webhooks on the trusted backend. Registration remains free; company access remains free; no per-application fee is introduced. Do not activate paid billing until the owner approves price, taxes, renewal, cancellation, refund, and provider setup.

### F. Ads and sponsorships

| Table | Purpose and key fields |
|---|---|
| `advertisers` | Advertiser organisation/contact record, with restricted access. |
| `ad_campaigns` | `id`, `advertiser_id`, `name`, `status`, `start_at`, `end_at`, `budget_minor_units`, `currency`, approval fields. |
| `ad_creatives` | `id`, `campaign_id`, `asset_path`, `destination_url`, `alt_text`, `review_status`. |
| `ad_placements` | `id`, `campaign_id`, `placement_key`, `priority`, `status`. |
| `ad_events` | Minimal impression/click aggregates; avoid unnecessary user-level tracking. |

Ad packages and placement counts must be configured from the approved commercial plan, not hard-coded as fabricated live inventory.

### G. Support, complaints, and reports

| Table | Purpose and key fields |
|---|---|
| `support_tickets` | `id`, `created_by`, `category`, `subject`, `status`, `priority`, `assigned_to`, timestamps. |
| `support_messages` | `id`, `ticket_id`, `sender_user_id`, `message`, `created_at`; restricted to ticket participants and authorized staff. |
| `platform_reports` | `id`, `reporter_user_id`, `target_type`, `target_id`, `reason_code`, `details`, `status`, `reviewed_by`, timestamps. |
| `moderation_actions` | `id`, `target_type`, `target_id`, `action_type`, `reason`, `actor_user_id`, `created_at`. |

### H. Notifications and communication

| Table | Purpose and key fields |
|---|---|
| `notifications` | `id`, `recipient_user_id`, `type`, `title`, `body`, `related_entity_type`, `related_entity_id`, `read_at`, `created_at`. |
| `notification_preferences` | Per-user email/in-app preference settings and timestamps. |
| `outbound_message_logs` | Delivery provider, template, status, timestamp, and provider reference; do not log secrets or full sensitive content. |

### I. AI, administration, and security

| Table | Purpose and key fields |
|---|---|
| `ai_usage_events` | `id`, `user_id` (nullable where appropriate), `feature_key`, `provider`, `model`, token/usage counts, estimated cost, currency, status, `created_at`. Never store API keys. |
| `admin_audit_logs` | Append-only: `id`, `actor_user_id`, `action`, `target_type`, `target_id`, `reason`, safe metadata, timestamp. Do not put passwords, tokens, or full private documents in logs. |
| `security_events` | Restricted security event metadata, severity, event type, actor/reference, timestamp, resolution status. Avoid collecting unnecessary IP/device data. |
| `platform_settings` | Key/value settings with typed validation, scope, updated_by, timestamps. Secrets belong in provider secret storage, never here. |
| `feature_flags` | Feature key, enabled state, rollout configuration, updated_by, timestamps. |
| `data_requests` | Privacy access/correction/deletion requests, requester, status, assigned reviewer, decision and completion timestamps. |

### J. Policies, consent, and retention

| Table | Purpose and key fields |
|---|---|
| `policy_documents` | Policy identity: `id`, `policy_key`, `title`, `audience`, `is_active`. |
| `policy_versions` | Immutable version: `id`, `policy_id`, `version_label`, `content_markdown` or approved content reference, `effective_at`, `published_at`, `approved_by`. |
| `policy_acceptances` | `id`, `user_id`, `policy_version_id`, `accepted`, `accepted_at`, `context`. |
| `retention_rules` | Data category, approved retention period, legal basis/owner decision reference, deletion/anonymisation method, review date. |

A policy change must create a new version; do not overwrite the version previously accepted by users. Legal wording and retention periods remain pending adult owner and legal review.

## 4. Relationship overview

- One Auth user has one base profile and may have one student profile.
- One company can have many company members, verification submissions, and opportunities.
- One verification submission can have multiple private verification documents and review events.
- One opportunity belongs to one company and can have many applications, moderation reviews, and saved records.
- One student can submit many applications and save many opportunities.
- One application belongs to one student and one opportunity; it can have status events and interview records.
- One student can have subscription history; payment transactions refer to the relevant subscription.
- Policy versions are immutable and referenced by acceptance/consent records.
- Admin actions affecting verification, moderation, payments, roles, or settings must create audit events.

## 5. Permission model and RLS requirements

RLS must be enabled on every table exposed through the client API. Hiding a button in the UI is not access control.

| Actor | Allowed access |
|---|---|
| Anonymous visitor | Read only published public opportunity fields and public company display fields explicitly approved for publication. No private profiles, applications, files, or internal queues. |
| Student | Read/update own permitted profile; read own applications, saved opportunities, notifications, and subscription summary; create/withdraw own applications according to status rules; never read another student's private data. |
| Company member | Read/manage only their own company profile within role permissions; submit verification material; manage their own eligible opportunities; read applicants only for their company's opportunities. No access to unrelated companies or students. |
| Support staff | Only assigned support records and minimum information needed for support; no automatic access to verification documents or payment secrets. |
| Moderator | Assigned moderation queues and necessary target information; cannot grant admin roles or change company verification unless separately granted that permission. |
| Admin | Operational management according to explicit permissions; sensitive actions are audited. |
| Owner | Highest platform configuration and staff/role governance, protected with strong MFA and audited access. |

Implementation rules:

1. Never trust a user ID, company ID, role, price, approval state, or payment status supplied by the browser.
2. Derive the authenticated user from the verified server session.
3. Use database constraints and trusted backend functions for status transitions.
4. Keep verification documents and CVs in private storage buckets. Use short-lived signed URLs only after server-side authorization.
5. Do not expose service-role credentials to the browser.
6. Use least-privilege staff permissions and MFA for privileged accounts.
7. Rate-limit authentication, application submission, file upload, reports, and sensitive actions.
8. Validate file type, size, ownership, and malware-scanning requirements before making files available.
9. Make audit logs append-only for normal application roles.
10. Test RLS with anonymous, Student A, Student B, Company A, Company B, Staff, Admin, and Owner test accounts before launch.

## 6. Important workflows

### Student onboarding
1. User registers through Auth.
2. Create base profile and student profile.
3. Present current Terms and Privacy versions.
4. Record each required acceptance with version and timestamp.
5. Keep the account in the correct onboarding state until required fields/consents are complete.
6. Do not request unnecessary sensitive information.

### Company onboarding and verification
1. Company representative registers and creates a company profile.
2. Company submits verification form and required documents to private storage.
3. Status becomes pending review.
4. Authorized Admin reviews and chooses approve, reject with reason, or request more information.
5. Record reviewer, decision, timestamp, reason, and event.
6. Company status changes only through the trusted backend/database permission path.

### Opportunity publication
1. Company creates a draft opportunity.
2. Validate required fields and posting-rules acceptance.
3. If company is verified and the listing meets the approved automatic-publication criteria, publish according to policy.
4. If company is unverified, queue for Admin review and keep it private.
5. Record every decision and status transition.
6. Only published opportunities appear in public search.

### Application
1. Student views a published opportunity.
2. Check eligibility and any required consent.
3. Create one application per student/opportunity unless re-application is explicitly enabled.
4. Notify the company without exposing unrelated student data.
5. Company updates status only for its own opportunity.
6. Student sees their own status and permitted feedback.

### Subscription
1. Student chooses an owner-approved plan.
2. Trusted backend creates hosted checkout session with payment provider.
3. Provider sends signed webhook to trusted backend.
4. Backend verifies signature and idempotently updates transaction/subscription status.
5. Client UI reads subscription status from trusted backend/database.
6. Cancellation/refund follows the approved policy. Never trust a browser redirect as proof of payment.

## 7. Indexes, constraints, and data quality

Create indexes for common filters and foreign keys, including:

- `opportunities(status, published_at)`
- `opportunities(company_id, status)`
- `opportunities(application_deadline)`
- `applications(student_user_id, submitted_at)`
- `applications(opportunity_id, status)`
- `company_verification_submissions(company_id, status)`
- `notifications(recipient_user_id, read_at, created_at)`
- `student_subscriptions(student_user_id, status)`
- `admin_audit_logs(actor_user_id, created_at)`

Use unique constraints for Auth profile IDs, company membership pairs, saved opportunity pairs, provider event IDs, and (unless re-application is approved) student/opportunity application pairs. Use foreign keys with deliberate delete behavior. Never cascade-delete audit or financial records without a reviewed retention/legal policy.

## 8. Backups, monitoring, and incident readiness

Before production:

- Confirm backup frequency, retention, restore procedure, and who can access backups.
- Test a restore into a separate environment.
- Monitor database availability, authentication failures, unusual access, storage usage, payment webhook failures, and unexpected cost.
- Define incident contacts, response steps, and user-notification responsibilities.
- Keep development, staging, and production environments separate.
- Do not assume a free-tier service includes automatic backups or production-grade recovery.

## 9. Decisions still required from the adult project owner

These must be confirmed before implementation or launch:

1. Final legal business/operator identity and support/grievance contact.
2. Countries/regions the service will accept users from.
3. Minimum age and rules for users who are minors; whether guardian consent is required.
4. Exact student subscription price, currency, billing cycle, taxes, renewal, cancellation, refunds, and grace period.
5. Payment provider and settlement/business verification requirements.
6. Required company verification documents and accepted company types.
7. Student profile fields and which fields a company can see, at what application stage, and with what consent.
8. CV/file types, size limits, retention, and deletion process.
9. Internship/interview listing fields, eligibility rules, and moderation standards.
10. Email/SMS provider and notification preferences.
11. Ad packages, advertiser checks, and placement inventory.
12. AI features, approved providers, data sent to them, consent, usage limits, and cost controls.
13. Data retention periods and deletion/anonymisation rules.
14. Staff roles, approval thresholds, and emergency account recovery.

## 10. Safe implementation sequence

1. Adult project owner reviews and approves this blueprint.
2. Confirm the outstanding business/legal decisions that affect the schema.
3. Create a separate development Supabase project owned by the adult project owner.
4. Implement schema migrations and constraints in development.
5. Implement Auth, role assignment, and RLS before connecting real user data.
6. Add private storage and signed-access flows.
7. Implement verification, opportunity moderation, and application workflows.
8. Add subscriptions only after commercial/legal/payment decisions are approved.
9. Add notifications, support, ads, AI, and admin analytics in controlled phases.
10. Run the full permission, abuse-case, backup/restore, and security test plan.
11. Only then consider a production project and public launch.

## 11. Current project status

- This is a design blueprint committed to the repository, not a live database.
- No Supabase project has been created or connected by this document.
- No authentication, private storage, payment processing, or real-data persistence is enabled by this document.
- The existing frontend must continue to show honest empty states until real backend features are implemented.
- Do not use real student/company information in the current frontend as a workaround.
