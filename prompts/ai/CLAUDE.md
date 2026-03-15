# Claude Code Instructions

## Project Context
This is an Angular v21 tutorial application using standalone components, signal-based state management, and ng-zorro-antd for UI.

## Code Style

### Components
- Use standalone components (no NgModules)
- Use signal-based inputs/outputs: `input()`, `output()`, `model()`
- Prefer `inject()` over constructor injection
- Use OnPush change detection when possible

### State Management
- Use `@ngrx/signals` with `signalStore`
- Use `withDevtools()` from `@angular-architects/ngrx-toolkit` for debugging
- Define explicit state interfaces

### File Naming
- Components: `component-name.ts` (not `.component.ts`)
- Templates: `component-name.html`
- Styles: `component-name.scss`
- Routes: `feature.routes.ts`

### Imports
- Use path aliases: `@shared/*`, `@core/*`
- Group imports: Angular, third-party, local

## Testing
- Use Vitest (not Jasmine/Karma)
- Test files: `*.spec.ts`

## Commands
```bash
npm start          # Dev server
npm test           # Run tests
npm run lint       # ESLint
npm run prettier   # Format code
```

## Do Not
- Create NgModules
- Use BehaviorSubject for component state (use signals)
- Add unnecessary comments or documentation
- Over-engineer solutions
