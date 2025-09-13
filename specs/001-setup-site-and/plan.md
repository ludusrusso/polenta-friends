# Implementation Plan: Setup Site and First MVP

**Branch**: `001-setup-site-and` | **Date**: 2025-09-13 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-setup-site-and/spec.md`

## Execution Flow (/plan command scope)

```
1. Load feature spec from Input path
   → If not found: ERROR "No feature spec at {path}"
2. Fill Technical Context (scan for NEEDS CLARIFICATION)
   → Detect Project Type from context (web=frontend+backend, mobile=app+api)
   → Set Structure Decision based on project type
3. Evaluate Constitution Check section below
   → If violations exist: Document in Complexity Tracking
   → If no justification possible: ERROR "Simplify approach first"
   → Update Progress Tracking: Initial Constitution Check
4. Execute Phase 0 → research.md
   → If NEEDS CLARIFICATION remain: ERROR "Resolve unknowns"
5. Execute Phase 1 → contracts, data-model.md, quickstart.md, agent-specific template file (e.g., `CLAUDE.md` for Claude Code, `.github/copilot-instructions.md` for GitHub Copilot, or `GEMINI.md` for Gemini CLI).
6. Re-evaluate Constitution Check section
   → If new violations: Refactor design, return to Phase 1
   → Update Progress Tracking: Post-Design Constitution Check
7. Plan Phase 2 → Describe task generation approach (DO NOT create tasks.md)
8. STOP - Ready for /tasks command
```

**IMPORTANT**: The /plan command STOPS at step 7. Phases 2-4 are executed by other commands:

- Phase 2: /tasks command creates tasks.md
- Phase 3-4: Implementation execution (manual or via tools)

## Summary

Create a showcase website for the Polenta & Deploy project using Next.js with TypeScript, shadcn/ui, and Tailwind CSS. The site will feature an interactive Italy map showing visited regions, event gallery, project timeline, and regional coverage visualization. No registration information will be displayed, and the site will not be SEO-optimized as it's intended as a private showcase.

## Technical Context

**Language/Version**: TypeScript with Next.js (latest stable)
**Primary Dependencies**: Next.js, React, Tailwind CSS, shadcn/ui components
**Storage**: Static files, no database required
**Testing**: No testing required
**Target Platform**: Web browsers (responsive design for desktop/mobile)
**Project Type**: web - frontend-only static website
**Performance Goals**: Fast loading with image optimization, lazy loading, code splitting
**Constraints**: WCAG 2.1 AA accessibility compliance, no SEO indexing
**Scale/Scope**: Small showcase website with ~5-10 pages, interactive map component

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

**Simplicity**:

- Projects: 1 (frontend only - static website)
- Using framework directly? YES (Next.js directly, no wrapper classes)
- Single data model? YES (static content, no complex DTOs)
- Avoiding patterns? YES (no Repository/UoW - static content only)

**Architecture**:

- EVERY feature as library? N/A (frontend components, not libraries)
- Libraries listed: UI components via shadcn/ui
- CLI per library: N/A (frontend project)
- Library docs: N/A (component documentation in code)

**Testing (NON-NEGOTIABLE)**:
NO TESTING REQUIRED

**Observability**:
NO OBSERVABILITY REQUIRED

**Versioning**:
NO VERSIONING REQUIRED

## Project Structure

### Documentation (this feature)

```
specs/[###-feature]/
├── plan.md              # This file (/plan command output)
├── research.md          # Phase 0 output (/plan command)
├── data-model.md        # Phase 1 output (/plan command)
├── quickstart.md        # Phase 1 output (/plan command)
├── contracts/           # Phase 1 output (/plan command)
└── tasks.md             # Phase 2 output (/tasks command - NOT created by /plan)
```

### Source Code (repository root)

```
# Option 1: Single project (DEFAULT)
src/
├── models/
├── services/
├── cli/
└── lib/

tests/
├── contract/
├── integration/
└── unit/

**Structure Decision**: Option 1 (Web application) - Frontend only (no backend needed for static showcase)

## Phase 0: Outline & Research

1. **Extract unknowns from Technical Context** above:

   - For each NEEDS CLARIFICATION → research task
   - For each dependency → best practices task
   - For each integration → patterns task

2. **Generate and dispatch research agents**:

```

For each unknown in Technical Context:
Task: "Research {unknown} for {feature context}"
For each technology choice:
Task: "Find best practices for {tech} in {domain}"

```

3. **Consolidate findings** in `research.md` using format:
- Decision: [what was chosen]
- Rationale: [why chosen]
- Alternatives considered: [what else evaluated]

**Output**: research.md with all NEEDS CLARIFICATION resolved

## Phase 1: Design & Contracts

_Prerequisites: research.md complete_

1. **Extract entities from feature spec** → `data-model.md`:

- Entity name, fields, relationships
- Validation rules from requirements
- State transitions if applicable

2. **Generate API contracts** from functional requirements:

- For each user action → endpoint
- Use standard REST/GraphQL patterns
- Output OpenAPI/GraphQL schema to `/contracts/`

5. **Update agent file incrementally** (O(1) operation):
- Run `/scripts/bash/update-agent-context.sh claude` for your AI assistant
- If exists: Add only NEW tech from current plan
- Preserve manual additions between markers
- Update recent changes (keep last 3)
- Keep under 150 lines for token efficiency
- Output to repository root

**Output**: data-model.md, /contracts/\*, failing tests, quickstart.md, agent-specific file

## Phase 2: Task Planning Approach

_This section describes what the /tasks command will do - DO NOT execute during /plan_

**Task Generation Strategy**:

- Load `/templates/tasks-template.md` as base
- Generate tasks from quickstart.md setup steps
- Generate tasks from component contracts for each UI element
- Generate tasks from data model for JSON file creation
- Create implementation tasks following dependency order

**Ordering Strategy**:

- Setup tasks: Next.js → shadcn/ui → project structure
- Foundation: Layout → Navigation → Basic pages
- Core features: Data files → Map component → Event gallery → Timeline
- Integration: Pages assembly → Responsive design → Performance
- Mark [P] for parallel execution (independent components)

**Task Categories**:

1. **Setup Tasks (1-5)**: Project initialization, dependencies
2. **Data Tasks (6-10)**: Create JSON files, type definitions
3. **Component Tasks (11-20)**: Core UI components implementation
4. **Page Tasks (21-25)**: Route pages and integration
5. **Polish Tasks (26-30)**: Responsive design, optimization

**Estimated Output**: ~30 numbered, ordered tasks in tasks.md

**IMPORTANT**: This phase is executed by the /tasks command, NOT by /plan

## Phase 3+: Future Implementation

_These phases are beyond the scope of the /plan command_

**Phase 3**: Task execution (/tasks command creates tasks.md)
**Phase 4**: Implementation (execute tasks.md following constitutional principles)
**Phase 5**: Validation (run tests, execute quickstart.md, performance validation)

## Complexity Tracking

_Fill ONLY if Constitution Check has violations that must be justified_

| Violation              | Why Needed                                 | Simpler Alternative Rejected Because                        |
| ---------------------- | ------------------------------------------ | ----------------------------------------------------------- |
| Testing simplification | Simple showcase site without complex logic | Full TDD approach overkill for static content display       |
| No library per feature | Frontend components, not backend libraries | Web UI components don't follow library architecture pattern |

## Progress Tracking

_This checklist is updated during execution flow_

**Phase Status**:

- [x] Phase 0: Research complete (/plan command)
- [x] Phase 1: Design complete (/plan command)
- [x] Phase 2: Task planning complete (/plan command - describe approach only)
- [ ] Phase 3: Tasks generated (/tasks command)
- [ ] Phase 4: Implementation complete
- [ ] Phase 5: Validation passed

**Gate Status**:

- [x] Initial Constitution Check: PASS (with testing simplification)
- [x] Post-Design Constitution Check: PASS
- [x] All NEEDS CLARIFICATION resolved
- [x] Complexity deviations documented

---

_Based on Constitution v2.1.1 - See `/memory/constitution.md`_
```
