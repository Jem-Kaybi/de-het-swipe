# ADR 0002 — Frontend tooling

**Date:** 2026-11-29  
**Status:** Accepted

## Context

Following the decision to adopt a frontend-first approach (ADR 0001), a technology stack is required that supports rapid development, straightforward deployment and future extensibility.

This project also serves two personal objectives: demonstrating existing professional capabilities through publicly accessible work and exploring unfamiliar technologies in a low-risk environment.

## Decision

Use the following frontend technology stack:

- React — UI library.
- TypeScript — programming language.
- Vite — development server and build tool.
- Bun — package management and development tooling.
- Oxlint — static code analysis.

## Rationale

### React and TypeScript

Much of my professional development experience involves proprietary applications that cannot be publicly shared.

Using React and TypeScript allows me to demonstrate my existing technical capabilities through an independently developed, publicly accessible project centred on a personal interest.

Using familiar technologies also allows me to focus on product development and engineering quality rather than learning an entirely new framework.

### Bun

Bun is used in my current professional environment. Choosing it allows me to demonstrate my familiarity with modern JavaScript tooling in a public project.

Recent software supply-chain security incidents have also motivated me to pay closer attention to dependency management and installation behaviour.

Bun's restrictive approach to dependency lifecycle scripts is an additional consideration. However, using Bun does not eliminate the security risks associated with third-party npm packages.

### Vite

Vite was selected as a lightweight development and build tool suitable for a client-side React application.

The initial release does not require server-side rendering or the additional capabilities provided by frameworks such as Next.js.

This project also provides an opportunity to gain practical experience with Vite while working within an otherwise familiar technology stack.

### Oxlint

Oxlint was selected primarily out of curiosity and a desire to explore alternatives to established linting tools such as ESLint.

A small, independent project provides an opportunity to evaluate unfamiliar tooling without the constraints of an existing enterprise codebase.

Performance and developer experience are additional considerations, although linting performance is not currently a project bottleneck.

## Consequences

### Benefits

- Builds upon existing professional experience.
- Provides opportunities to explore unfamiliar development tooling.
- Supports a lightweight, frontend-first architecture.
- Enables straightforward static deployment.

### Limitations

- Vite and Oxlint introduce a learning curve.
- Oxlint may not provide equivalent coverage for every ESLint rule or plugin.
- Bun may introduce compatibility considerations with certain dependencies or development tools.
- Dependency security remains an ongoing responsibility regardless of package manager choice.

## Future considerations

Evaluate these tooling choices as the application evolves.

If compatibility, linting coverage or other limitations become significant, reconsider the relevant tooling based on actual project requirements rather than hypothetical concerns.