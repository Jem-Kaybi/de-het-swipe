# ADR 0001 — Frontend-first development

**Date:** 2026-11-29  
**Status:** Accepted

## Context

The project aims to help Dutch learners practise noun articles (*de* and *het*) through a simple, swipe-based learning experience.

The initial priority is to validate the concept and deliver a working application before investing in more complex functionality or infrastructure.

## Options considered

- Frontend-only web application.
- Full-stack web application from the outset.
- Native mobile application.

## Decision

Develop the initial release as a frontend-only web application with a bundled vocabulary dataset.

## Rationale

- Validate the core learning concept before investing in additional infrastructure.
- Prioritise building and delivering a working application over extensively planning hypothetical future features.
- Reduce initial development and deployment complexity.
- Enable free static hosting.
- Establish a working foundation that can be extended in subsequent phases.

Build something real rather than stay in dreamland forever.

## Consequences

### Benefits

- Faster delivery of a working prototype.
- Reduced infrastructure and maintenance requirements.
- Greater focus on the core learning experience.

### Limitations

- No user accounts or profiles.
- No server-side progress tracking.
- Any persisted progress is limited to the user's browser.
- Vocabulary is limited to a bundled dataset.
- Updating the bundled vocabulary requires a new deployment.

## Future considerations

Once the initial concept is implemented and working, phase two will explore introducing a backend to support functionality that cannot be adequately provided by a frontend-only application.

Potential features include:

- User accounts and profiles.
- Persistent, cross-device learning progress.
- Server-managed vocabulary collections.
- Personalised learning experiences based on historical progress.

The backend should introduce meaningful additional capabilities rather than unnecessarily replicate existing frontend functionality.