# Copilot Instructions for MyStudentApp

## Project Overview
This is an Angular 17+ application using standalone components and modern Angular features (no NgModules). The entry point is `src/main.ts`, which bootstraps the `App` component with configuration from `src/app/app.config.ts`. Server-side rendering is supported via `src/main.server.ts` and related config files.

## Key Architectural Patterns
- **Standalone Components:** All components (e.g., `App`, `MyHomePageComponent`, `Home`, `MyStudent`) are defined as standalone. They use the `imports` array in their `@Component` decorator to declare dependencies.
- **Routing:** Routes are defined in `src/app/app.routes.ts` (client) and `src/app/app.routes.server.ts` (server). The router is provided via `provideRouter(routes)` in `app.config.ts`.
- **Configuration:** Application-wide providers are set up in `src/app/app.config.ts` and merged with server-specific providers in `src/app/app.config.server.ts`.
- **Component Usage:** To use a component in a template, ensure it is included in the `imports` array of the parent component. Example:
  ```typescript
  @Component({
    selector: 'app-root',
    imports: [RouterOutlet, MyHomePageComponent],
    templateUrl: './app.html',
    styleUrl: './app.css'
  })
  ```
- **No NgModule:** There is no `AppModule`. All configuration is done via standalone components and `ApplicationConfig` objects.

## Developer Workflows
- **Start Dev Server:**
  ```bash
  npm start
  # or
  ng serve
  ```
- **Run Tests:**
  ```bash
  npm test
  # or
  ng test
  ```
- **Build:**
  ```bash
  ng build
  ```
- **Scaffold Components:**
  ```bash
  ng generate component <name>
  ```

## Project-Specific Conventions
- **Component Imports:** Always add new components to the `imports` array of any parent component that uses their selector in its template.
- **File Structure:**
  - Main app logic: `src/app/`
  - Entry points: `src/main.ts`, `src/main.server.ts`
  - Public assets: `public/`
- **Testing:** Unit tests for components are in the same folder as the component, named `<component>.spec.ts`.

## Integration Points
- **Angular CLI:** All build, serve, and test commands use Angular CLI.
- **SSR:** Server-side rendering is configured via `@angular/ssr` and the `main.server.ts` entry point.

## Common Pitfalls
- If a component selector is not recognized in a template, ensure the component is listed in the `imports` array of the parent component.
- There is no `declarations` or `NgModule`—all dependencies must be explicitly imported.

## References
- `src/app/app.ts` (App component)
- `src/app/my-home-page-component/my-home-page-component.ts` (Example standalone component)
- `src/app/app.config.ts` and `src/app/app.config.server.ts` (Configuration)
- `src/main.ts` and `src/main.server.ts` (Bootstrap)
- `README.md` (Developer workflow)

---

For questions or unclear patterns, review the referenced files or ask for clarification.
