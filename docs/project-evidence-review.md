# Project Evidence Review

This document defines how project records should be reviewed before they are expanded from portfolio previews into public case studies. A project title, category, or screenshot is not sufficient evidence for business context, Marvin's role, implementation details, technology, or outcomes.

## Review states

### Verification status

| State | Meaning |
| --- | --- |
| `confirmed` | Supported by a reliable source that can be retained or cited internally. |
| `partially-confirmed` | Some elements are supported, but important details still need review. |
| `unverified` | A claim has been recorded but has not been checked against a reliable source. |
| `missing` | No factual information has been recorded. |
| `not-applicable` | The field does not apply to this project. |

### Publication permission

| State | Meaning |
| --- | --- |
| `approved` | Public use has been explicitly approved. |
| `internal-only` | Material may be retained internally but not published. |
| `permission-unknown` | No documented publication decision exists. |
| `anonymized` | Publication is permitted only in an anonymized form. |
| `prohibited` | Public use is not permitted. |

### Confidentiality

| State | Meaning |
| --- | --- |
| `public` | Confirmed suitable for public presentation. |
| `sanitized` | Sensitive details were removed and the sanitized version was reviewed. |
| `confidential` | Contains information that must not be published. |
| `review-required` | Confidentiality has not been assessed. |

### Client disclosure

| State | Meaning |
| --- | --- |
| `named` | The client or company may be identified. |
| `anonymized` | Context may be described without naming the client or company. |
| `undisclosed` | No public disclosure decision has been recorded. |
| `portfolio-example` | The work is a portfolio or demonstration example rather than represented client delivery. |
| `personal-project` | The work was independently created as a personal project. |

### Metric verification

| State | Meaning |
| --- | --- |
| `verified` | The number is supported by an attributable source and calculation method. |
| `approximate` | The number is based on evidence but rounded or estimated; the basis must be documented. |
| `illustrative` | The number is sample or demonstration data and must not be presented as a client outcome. |
| `unverified` | The number has not been checked and must not be published as fact. |

### Case-study readiness

| State | Meaning |
| --- | --- |
| `ready` | Core evidence, publication review, and media safeguards are complete. |
| `partial` | At least two core evidence areas contain substantive information, but the complete-case-study standard is not met. |
| `blocked` | A known confidentiality, permission, credential, personal-data, or redaction issue prevents publication. |
| `preview-only` | The record currently supports only its existing title/category/media preview. |

Readiness is calculated by `getProjectReadiness`; it is not manually stored on project records.

## Minimum full-case-study evidence

A full case study normally requires:

1. Confirmed or partially confirmed problem statement.
2. Confirmed or partially confirmed description of Marvin's exact contribution.
3. Confirmed or partially confirmed solution description.
4. At least one confirmed or partially confirmed implementation detail.
5. A documented client-disclosure decision.
6. Reviewed confidentiality and publication-permission states.
7. Publication-safe media, or an intentional decision to publish without media.
8. No exposed credentials, personal information, or unreviewed redactions.

Quantified outcomes are optional. If used, every metric needs a verification state, source note, timeframe, baseline, calculation method, and confirmation that it describes an actual result rather than dashboard sample data.

## Verifying metrics

1. Identify the source system, report, or approved stakeholder statement.
2. Record the baseline, comparison period, unit, timeframe, and calculation method.
3. Separate measured outcomes from projections, estimates, and illustrative dashboard values.
4. Confirm that Marvin's contribution can reasonably be connected to the result without claiming sole causation.
5. Obtain approval to publish the number and its client or company context.
6. Mark unsupported numbers `unverified` and keep them out of public copy.

## Reviewing publication permission

For every screenshot or GIF:

1. Establish who owns the interface, data, branding, and media capture.
2. Confirm whether employer, client, subcontractor, vendor, or platform agreements restrict publication.
3. Review customer, employee, financial, operational, location, contact, and account information.
4. Check for credentials, API keys, tokens, URLs, filenames, notifications, and browser autofill.
5. Confirm whether logos, vendor names, or client branding may remain visible.
6. Record approval in a durable form and identify the approved media version.

`permission-unknown` is not approval.

## Sanitizing screenshots and GIFs

1. Duplicate the original and retain it outside the public asset set.
2. Remove or replace credentials, personal information, sensitive values, account identifiers, and internal URLs.
3. Prefer replacement data over blur when reconstruction could reveal the original information.
4. Review every frame of animated media; a safe first frame does not make a GIF safe.
5. Remove hidden metadata where applicable.
6. Export a sanitized derivative with a new filename and record its redaction status.
7. Have a second reviewer check the final derivative before marking it `sanitized` or `redacted`.

## Documenting Marvin's role

Record what Marvin personally analyzed, designed, built, configured, tested, documented, taught, or led. Distinguish individual contribution from team output. Do not convert a project title, screenshot, employer responsibility, or adjacent experience record into a claim of sole authorship.

Document:

- Decision-making responsibility.
- Deliverables personally produced.
- Work completed by collaborators.
- Existing systems or templates that were adapted.
- Review, approval, or implementation responsibilities held by others.

## Classifying work context

| Context | Documentation needed |
| --- | --- |
| Direct client work | Contracting relationship, permitted client disclosure, exact scope, and publication approval. |
| Employer work | Employer, role, ownership restrictions, team context, and permission to publish work product. |
| Subcontracted work | Prime contractor relationship, end-client disclosure restrictions, exact contribution, and both applicable permission boundaries. |
| Personal work | Confirmation that Marvin created it independently and that any source data or third-party assets may be published. |
| Demo | Confirmation that it demonstrates a capability rather than a production client result; use only non-sensitive sample data. |
| Portfolio example | Clear labeling that prevents readers from interpreting illustrative context or values as client delivery or measured outcomes. |

## Priority project matrix

All missing columns below mean that the canonical record does not currently provide the fact. They do not mean the fact does not exist.

| Project ID | Readiness | Context | Contribution | Technology | Outcome | Permission | Confidentiality | Media risk | Recommended next action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `inventory-intelligence-dashboard` | preview-only | Missing | Missing | Missing | Missing | permission-unknown | review-required | Dashboard values and operational data need provenance review. | Interview Marvin; verify data origin, role, implementation, outcomes, and screenshot rights. |
| `operational-metrics-dashboard` | preview-only | Missing | Missing | Missing | Missing | permission-unknown | review-required | Operational values may be client, sanitized, or illustrative. | Establish business context and data status before drafting a case study. |
| `geospatial-analysis-dashboard` | preview-only | Missing | Missing | Missing | Missing | permission-unknown | review-required | Location or operational data may require sanitization. | Verify dataset rights, audience, contribution, and publication safety. |
| `sales-dashboard` | preview-only | Missing | Missing | Missing | Missing | permission-unknown | review-required | Sales and financial values may be sensitive or illustrative. | Confirm data provenance, contribution, technologies, outcomes, and permission. |
| `supply-chain-dashboard` | preview-only | Missing | Missing | Missing | Missing | permission-unknown | review-required | Supply-chain and operational values require review. | Document reporting and consulting context without inferring an engagement. |
| `client-onboarding-automation` | preview-only | Missing | Missing | Missing | Missing | permission-unknown | review-required | GIF frames may expose systems, records, notifications, or branding. | Review every frame; document trigger, controls, role, implementation, and outcomes. |
| `acuity-appointments-sync-live-updates` | preview-only | Missing | Missing | Missing | Missing | permission-unknown | review-required | Vendor-named GIF may expose appointment or personal data. | Confirm vendor-media rights and review every frame before publication approval. |
| `listflex-lead-pipeline` | preview-only | Missing | Missing | Missing | Missing | permission-unknown | review-required | Vendor-named GIF may expose lead or contact information. | Verify workflow facts, branding rights, and personal-data sanitization. |
| `low-stock-replenishment-system-flow` | preview-only | Missing | Missing | Missing | Missing | permission-unknown | review-required | GIF may expose operational systems, values, or branding. | Document process context and contribution; review every frame. |
| `tableau-automation-reporting-pipeline` | preview-only | Missing | Missing | Missing | Missing | permission-unknown | review-required | Vendor-named GIF and report values require permission and data review. | Verify implementation facts, branding rights, values, and all GIF frames. |
| `driving-school-student-portal` | preview-only | Missing | Missing | Missing | Missing | permission-unknown | review-required | Screens may include student, schedule, or account information. | Establish work context and review every screen for personal data and credentials. |
| `documentation-chatbot-app` | preview-only | Missing | Missing | Missing | Missing | permission-unknown | review-required | GIF may expose documents, prompts, responses, or system details. | Confirm use case, role, technology, source-document rights, and frame safety. |
| `hiring-pipeline-dashboard` | preview-only | Missing | Missing | Missing | Missing | permission-unknown | review-required | GIF may expose applicant or employee information. | Review every frame and document data source, contribution, and permission. |
| `photo-dashboard-master-script` | preview-only | Missing | Missing | Missing | Missing | permission-unknown | review-required | GIF may expose images, filenames, accounts, or operational data. | Review frames; document users, role, implementation, and media rights. |
| `hiretrack-recruitment-tracking-platform` | blocked | Missing | Missing | Missing | Missing | permission-unknown | review-required | Current media contains or may contain visible demo credentials; recruitment screens may contain personal data. | Keep excluded from featured selections; redact credentials and review every screen before reconsideration. |
| `suit-consultations-process-flow` | preview-only | Missing | Missing | Missing | Missing | permission-unknown | review-required | GIF may expose client workflow, operational details, or branding. | Verify engagement context, role, process ownership, and publication rights. |
| `asset-maintenance-dashboard` | preview-only | Missing | Missing | Missing | Missing | permission-unknown | review-required | Asset and maintenance values may be sensitive or illustrative. | Verify data provenance, business context, contribution, and screenshot rights. |
