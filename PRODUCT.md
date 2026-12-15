# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters, hiring managers, and technical interviewers reviewing Dustin Perry's software engineering and cybersecurity qualifications.

## Product Purpose

Present professional experience, education, credentials, technical competencies, and engineering projects in one clear, credible portfolio. Success means visitors can quickly understand the work, verify its context, and reach Dustin.

## Positioning

An interactive systems model introduces engineering depth, while the résumé and project record provide the professional evidence. The visual experience must reinforce—not compete with—the facts.

## Operating Context

Visitors may scan the page quickly on a phone or desktop, follow project and credential links, download the résumé PDF, and contact Dustin. The source repository and GitHub Pages deployment are the portfolio's publishing path.

## Capabilities and Constraints

- The site presents factual résumé content and links to the listed project repositories and issuer-hosted digital credentials.
- Project descriptions and architecture summaries must stay within the evidence already present in the repository and résumé.
- The 3D visualization is illustrative; it is not a representation of a deployed production system.
- The degree completion year is inconsistent across the existing site (2029) and source PDF (2027). Keep the existing site value unless the résumé owner confirms a correction.
- Do not add unsupported customer, outcome, security, or performance claims.

## Evidence on Hand

- `public/Dustin_Perry_Resume.pdf` — source résumé.
- `src/data.ts` — current résumé content, project summaries, skills, credentials, and work history.
- Project source and live links in `src/data.ts`.
- Issuer-hosted credential links in `src/data.ts`.

No project benchmarks, customer endorsements, or external security attestations are asserted.

## Product Principles

- Preserve employment, education, credential, and skills facts.
- Show real project work and explain its architecture without overstating it.
- Let the visitor move from an immersive introduction to familiar, scannable evidence.
- Keep contact and résumé actions easy to find.
- Treat accessibility and responsive behavior as core functionality.

## Accessibility & Inclusion

Provide semantic structure, keyboard-operable controls, visible focus, responsive layouts, and reduced-motion behavior. The 3D visualization must have a non-WebGL fallback and must not be required to understand the page. Continuous model motion must be pausable.
