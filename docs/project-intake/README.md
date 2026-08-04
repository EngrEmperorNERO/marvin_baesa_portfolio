# Project Evidence Intake Workflow

These files collect factual project evidence before any case-study copy is written or any canonical project record is changed.

> **Warning:** Codex must not turn unanswered, uncertain, inferred, or screenshot-derived information into public claims.

## Workflow

1. Complete one project intake file using concrete facts rather than promotional language.
2. Verify each factual claim and retain the evidence or source used for verification.
3. Review screenshots, GIFs, branding, publication permission, confidentiality, credentials, and personal information.
4. Ask Codex to map only confirmed responses into the matching canonical project record.
5. Run `getProjectReadiness`, `getProjectReviewIssues`, and the safe-media utilities.
6. Review every resulting public statement and media choice manually.
7. Build a detail route only when the project is ready or deliberately approved for publication as partial.

Completing an intake file does not update `src/data/projects.ts`, change readiness, approve publication, or make a claim public.

## How to answer

- Record what happened, who did it, and what evidence supports it.
- Separate Marvin's work from work completed by teammates, employers, agencies, clients, or vendors.
- Use `Unknown` when the answer has not been established.
- Use `Not applicable` only when the field genuinely does not apply.
- Do not require or manufacture a quantified result.
- Do not identify a client unless naming permission is documented.
- Do not infer tools, workflows, outcomes, or responsibilities from titles or media.
- Attach or cite evidence without placing confidential material in this repository.

## Allowed review states

- Verification: `confirmed`, `partially-confirmed`, `unverified`, `missing`, `not-applicable`
- Publication permission: `approved`, `internal-only`, `permission-unknown`, `anonymized`, `prohibited`
- Confidentiality: `public`, `sanitized`, `confidential`, `review-required`
- Client disclosure: `named`, `anonymized`, `undisclosed`, `portfolio-example`, `personal-project`
- Metric verification: `verified`, `approximate`, `illustrative`, `unverified`
- Redaction: `not-required`, `not-reviewed`, `required`, `partially-redacted`, `redacted`
- Readiness: `preview-only`, `partial`, `ready`, `blocked`

See `docs/project-evidence-review.md` for definitions and `docs/project-intake/field-mapping.md` before requesting a canonical-data update.

## Intake files

- `inventory-intelligence-dashboard.md`
- `client-onboarding-automation.md`
- `driving-school-student-portal.md`
- `low-stock-replenishment-system-flow.md`
- `suit-consultations-process-flow.md`

Use `_template.md` for additional projects.
