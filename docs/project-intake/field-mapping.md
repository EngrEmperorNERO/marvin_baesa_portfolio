# Intake-to-Project Field Mapping

An intake file is a review source, not canonical data. Responses must be reviewed manually before selected facts are mapped into `src/data/projects.ts`.

## Mapping rules

1. Map only facts supported by the stated evidence or source.
2. Preserve uncertainty through the matching `verificationStatus`.
3. Do not convert `Unknown`, blank, inferred, or screenshot-derived answers into field values.
4. Do not convert polished summaries into facts unless their underlying statements are independently supported.
5. Map media answers per media item rather than applying one decision to every screenshot or GIF.
6. Run readiness utilities only after the canonical record is intentionally updated and reviewed.

## Canonical field map

| Intake section | Canonical `Project` field | Mapping guidance |
| --- | --- | --- |
| Project identity | `slug`, `shortDescription`, `projectType`, `status`, `dateLabel` | Keep the existing ID and slug. Add descriptions, lifecycle status, or dates only when verified. |
| Engagement context | `clientContext` | Describe whether the work was direct client, employer, subcontracted, agency, personal, demonstration, or portfolio work without overstating the relationship. |
| Client disclosure | `clientDisclosure` | Use exactly `named`, `anonymized`, `undisclosed`, `portfolio-example`, or `personal-project`. |
| Industry | `industry` | Map only a confirmed industry description. Do not infer it from screenshots or a project title. |
| Business or operational problem | `problem` | Record the pre-existing problem separately from the delivered solution. |
| Affected users | `affectedUsers` | Use factual user or stakeholder groups; avoid inferred personas. |
| Constraints | `constraints` | Map confirmed technical, operational, timing, permission, data, or organizational constraints. |
| Marvin's role | `role` | State the formal or practical role without implying sole authorship. |
| Exact personal contribution | `contribution` | Record only work Marvin personally completed or led. |
| Team context | `teamContext` | Identify individual versus collaborative delivery and separate teammate responsibilities. |
| Solution | `solution` | Describe what was actually designed or built, not the intended marketing benefit. |
| Implementation | `implementation` | Map concrete steps such as sources, triggers, transformations, interfaces, scheduling, controls, testing, deployment, and maintenance. |
| Technologies | `technologySkillIds` | Map exact tools to existing canonical skill IDs. Add no new skill claim without separate review. Record what each tool was used for in review notes or implementation details. |
| Qualitative outcomes | `qualitativeOutcomes` | Map observed changes only when supported. Keep expectations and intended benefits separate. |
| Quantitative outcomes | `quantitativeOutcomes` | Create one metric record per result with label, value, order, verification state, and source note. |
| Lessons | `lessons` | Map factual retrospective observations attributable to Marvin. |
| Limitations | `limitations` | Record known scope, evidence, implementation, or publication limitations. |
| Current status and next steps | `nextSteps` and `status` | Separate current lifecycle status from proposed future work. |
| Specialization relevance | `specializationIds` | Map only reviewed relevance to existing specialization IDs. This is editorial classification, not delivery evidence. |
| Related experience | `relatedExperienceIds` | Link only when the project-to-experience relationship is confirmed; do not infer from similar subject matter. |
| Confidentiality | `confidentiality` | Use exactly `public`, `sanitized`, `confidential`, or `review-required`. |
| Publication permission | `publicationPermission` | Use exactly `approved`, `internal-only`, `permission-unknown`, `anonymized`, or `prohibited`. |
| Overall evidence review | `verificationStatus` | Summarize the reviewed project evidence without overriding field-level statuses. |
| Review notes and missing evidence | `reviewNotes`, `reviewChecklist` | Keep internal questions and unresolved evidence out of public presentation components. |
| Screenshot and media review | `mediaItems` | Map each asset's alt text, caption, permission, confidentiality, redaction state, credentials, personal data, branding, poster, and internal review notes independently. |

## Metric mapping

For each metric, require:

- Exact value and unit.
- Baseline and comparison period, when relevant.
- Calculation method.
- Evidence or source.
- Permission to publish.
- One of `verified`, `approximate`, `illustrative`, or `unverified`.

`illustrative` dashboard values are not business outcomes. `unverified` values must not become public claims.

## Media mapping

For each screenshot or GIF, review every applicable field in `ProjectMediaItem`:

- `publicationPermission`
- `confidentialityStatus`
- `redactionStatus`
- `containsCredentials`
- `containsPersonalData`
- `containsClientBranding`
- `reviewNotes`

GIFs require frame-by-frame review. A safe thumbnail or first frame does not establish that the complete file is safe.

## Readiness

Do not write a readiness value into the canonical project record. After reviewed answers are mapped, derive readiness with `getProjectReadiness` and inspect `getProjectReviewIssues`.
