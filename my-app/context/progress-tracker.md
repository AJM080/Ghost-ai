# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase

- Editor chrome shell (feature-specs/02-editor.md)

## Current Goal

- Define the next implementation goal here.

## Completed

- Design system setup per feature-specs/01-design-system.md:
  - shadcn/ui installed and configured (`components.json`, base-nova preset).
  - Added `components/ui/{button,card,dialog,input,textarea,scroll-area}.tsx`.
  - Installed `lucide-react`.
  - `lib/utils.ts` created with `cn()` (clsx + tailwind-merge).
  - `app/globals.css` rewritten with the dark-only palette from `context/ui-context.md` (`--bg-base`, `--bg-surface`, `--bg-elevated`, `--bg-subtle`, borders, text, accent/AI/state colors), mapped onto shadcn's semantic tokens (background/foreground/card/popover/primary/secondary/muted/accent/destructive/border/input/ring) and exposed as the documented utilities (`bg-base`, `bg-surface`, `text-copy-primary`, `text-copy-muted`, `border-surface-border`, `text-brand`, `bg-accent-dim`, etc.).
  - `app/layout.tsx`: `<html>` now always carries the `dark` class (project is dark-only, no toggle) so the components' `dark:` variant refinements apply.
  - Verified: `tsc --noEmit` clean, `next build` succeeds, and a temporary render of all 6 components (removed afterward) confirmed dark styling end to end.
- Editor chrome shell per feature-specs/02-editor.md:
  - Added shadcn `components/ui/tabs.tsx` (via `shadcn` CLI, base-nova preset — no new package dependency, ships as part of `@base-ui/react`).
  - `components/editor/editor-navbar.tsx`: fixed-height (`h-14`) top navbar, three-section grid (left/center/right), left section has the sidebar toggle button swapping `PanelLeftOpen`/`PanelLeftClose` based on the `isSidebarOpen` prop, right section left empty for now, `bg-surface` with `border-b border-surface-border`. Controlled via `isSidebarOpen`/`onToggleSidebar` props (state is owned by whatever page composes it later).
  - `components/editor/proyect-sidebar.tsx`: fixed-position floating overlay (does not push layout), slides in/out from the left via `translate-x` transition, controlled by `isOpen`/`onClose` props. Header with "Proyects" title + close button, shadcn `Tabs` ("My Proyects" / "Shared") each showing an empty placeholder state, full-width "New Proyect" button with a `Plus` icon pinned at the bottom. Note: component/file name and copy intentionally use the "Proyect(s)" spelling from the feature spec, not "Project(s)" — kept verbatim per spec.
  - `components/dialogs/app-dialog.tsx`: reusable `AppDialog` pattern wrapping the existing (protected) `components/ui/dialog.tsx` primitives — accepts `title`, optional `description`, optional `footer`, and `children` for body content. Styling comes entirely from the existing token-mapped shadcn Dialog primitives (`bg-popover`/`bg-muted` etc., already wired to `globals.css`); no new dialog instance was wired up anywhere yet, per spec ("do not build actual dialogs yet").
  - Verified: `tsc --noEmit` clean, `eslint` clean, and a temporary composition in `app/page.tsx` (reverted afterward) exercised sidebar open/close toggling and the `AppDialog` open state in a real browser via Playwright — screenshots confirmed dark styling, floating/non-pushing sidebar behavior, and dialog rendering with no console errors.

## In Progress

- None.

## Next Up

- Add the next planned feature unit here.

## Open Questions

- None currently.

## Architecture Decisions

- shadcn CLI offered a "Base" (Base UI, `@base-ui/react`) vs "Radix" component library choice; chose the CLI-recommended "Base" option with the "Nova" preset (Lucide icons + Geist font), since it matched this project's existing icon/font choices. Note for future component additions: Base UI primitives use a `render={<X />}` prop instead of Radix's `asChild`.
- The color token `base` is intentionally NOT registered as a generic Tailwind `--color-*` theme key — doing so overrides the built-in `text-base` font-size utility (both resolve to the same class name). Instead, `bg-base` is defined as a scoped `@utility` rule in `app/globals.css`. Keep this in mind if extending the palette with other short/common words.

## Session Notes

- Dark-only theme tokens now live in `app/globals.css` `:root` (no `.dark`/light duality) exactly per `context/ui-context.md`; the `dark` custom variant is still defined and applied globally because shadcn's generated components use `dark:` for state-refinement classes, not for theme switching.
