# Decision log — Weather Dashboard (Task 1)

## 2026-12-12 — Onboarding & environment check

- **Did:** Reviewed the starter and `docs/TASK.md`, agreed on the working format (student decides and writes code; AI coaches). Student ran `pnpm install`, `pnpm dev`, `pnpm test` — all working.
- **Options considered:** none (no design choice in this step).
- **Decision & justification:** Unresolved (not student's call) — no decision point in this step.
- **Concepts explained:** role of each tool in the stack (Vite, TypeScript, Oxlint/Oxfmt, Husky, Vitest + RTL); purpose of the decision log.
- **TODO:** read React basics, sketch the app plan.

## 2026-12-14 — React basics & first app plan (draft)

- **Did:** Student read react.dev "Learn" sections (components, JSX, props, state, events, conditional rendering, lists, TypeScript, Thinking in React) and explained back props vs state and why `setState` is needed instead of a plain variable — answers correct. Student drafted a plan: `App` (submitted search params, search result, request status, saved list), `Header`/`Footer` (stateless), `SearchBar` (city input + units), `WeatherCard` (props only, "add" button), `SavedLocations` (list via props), `ErrorBoundary` (has-error state). Derived, not stored: saved count, weather description, °F from °C.
- **Options considered:** decomposition guided by react.dev "Thinking in React" (minimal state, where each piece of state lives).
- **Decision & justification:** Unresolved (not student's call) — plan is a draft; AI asked follow-up questions (data flow SearchBar → App, units vs °F conversion, geocoding step, where fetching happens) before the student finalizes it.
- **Concepts explained:** imperative DOM updates vs declarative React (UI as a function of state); component, JSX, props, state, events.
- **TODO:** finalize the plan after answering the follow-up questions; then start Feature 2.

## 2026-12-14 — App plan: data flow & fetch chain

- **Did:** Student answered the follow-up questions and refined the plan (no code yet).
- **Options considered:** where search input/state lives and how it reaches `App` (react.dev "Sharing state between components", passing handlers as props); where fetching happens; Open-Meteo Geocoding + Forecast APIs.
- **Decision & justification:**
  - `SearchBar` owns the input and units; on submit it calls a handler received from `App` via props — "props can carry functions, so `App` gets the city and units when the form is submitted."
  - Search = two sequential requests: geocoding (city → lat/lon), then forecast with those coordinates; if the city isn't found, show a "city not found" error and skip the second request. Refetching a saved location reuses its stored coordinates — "we already have them."
  - `App` stores the submitted search params, result and status; the request runs in `useEffect` triggered by the params change, and the result goes to `WeatherCard` via props — "`App` owns the params, result and loading status."
- **Concepts explained:** lifting state up; data flows down, events flow up via callback props; Open-Meteo forecast needs coordinates, `temperature_unit` parameter.
- **TODO:** decide what `weather.tempC` stores when the request is in °F (spec requires fetching in the selected units — "always Celsius" ruled out by the student). Revisit at the `useEffect` step: does the effect rerun when the same city + units are searched twice?

## 2026-12-14 — Stored temperature units

- **Did:** Decided how the cached temperature is stored (no code yet).
- **Options considered:** (A) convert the API value to °C and store it in `tempC`, converting back for display; (B) store the value exactly as returned in the selected units, interpreted via the location's `units`. Criteria: does the stored value match the field name; number of conversions and rounding drift; ease of showing all locations in one unit later.
- **Decision & justification:** Option B, with the field renamed from `tempC` to a unit-neutral name (e.g. `temperature`) — "simpler to implement, no extra calculations and no rounding error from conversion." Student first leaned to A because of the `tempC` name; switched after a clarification in the course chat that the field may be renamed.
- **Concepts explained:** spec vs. implementation detail — `TASK.md` presents the `SavedLocation` shape as given, so the rename is a deliberate deviation to mention in the PR.
- **TODO:** mention the field rename and its source (course chat clarification) in the PR description.

## 2026-12-15 — Feature 2: SearchBar (first version) + review

- **Did:** Student wrote `src/components/SearchBar.tsx` (controlled city input, `<select>` for `metric`/`imperial`, form `onSubmit` with `preventDefault`, trimmed-city check, Search button disabled when empty) and `src/types/weather.ts` (`Units`, `SearchParams`); `App` stores submitted params in `useState` and temporarily prints them. Lint, format, tests and `tsc` pass. AI review findings: input/select have no labels (a11y + RTL queries), empty-city check duplicated (disabled button + submit guard), search/results layout areas and styling still missing, inconsistent type import paths, optional props destructuring.
- **Options considered:** units control as `<select>` vs radio buttons; where shared types live; how to block empty searches (react.dev `<input>`, `<select>`, `<form>`, TypeScript DOM events).
- **Decision & justification:** Student chose `<select>`, a separate `src/types/weather.ts`, and a type guard on the select value instead of a type cast. Unresolved (not student's call) — AI hasn't yet asked for the reasons; asked during review.
- **Concepts explained:** labels vs placeholder for accessibility; Testing Library query priority (by role/label); type guard vs `as` cast.
- **Skills used:** /review
- **TODO:** address review findings; finish the layout (search area + results area); then the testing-strategy decision for `SearchBar`.

## 2026-12-15 — Feature 2: review follow-up

- **Did:** Student added a `<label>` for the city input and unified type import paths. Verified in the browser that Enter does not submit while the button is disabled and does submit once text is entered.
- **Options considered:** type guard vs `as` cast; `<select>` vs radio buttons; shared types file vs per-component types; keeping one or both empty-city checks; props destructuring vs `props.x`.
- **Decision & justification:**
  - Type guard — "safer and more precise: I check the value at runtime instead of just declaring the assumed type."
  - `<select>` — "I like how a dropdown looks; radio buttons would also work."
  - Shared types in `src/types/weather.ts` — "reused across components and later in the API layer without duplication"; component-specific types stay inside the component.
  - Keep both empty-city checks — "the disabled button prevents clicking; the submit guard protects against empty/whitespace input." (AI noted both checks currently use `trim()`, so the guard's real purpose is a fallback if `disabled` changes; student asked to refine the reason.)
  - No props destructuring for now — "I'm a beginner and `props.x` is clearer to me."
- **Concepts explained:** `useId` / wrapping `<input>` in `<label>` to avoid hard-coded duplicate ids.
- **Skills used:** /review
- **TODO:** label for the units `<select>`; refine the double-check justification; hard-coded `id="city"` (optional); build the search area + results area layout.

## 2026-12-15 — Feature 2: layout, styles & review

- **Did:** Student wrapped the input and the units `<select>` in `<label>` elements (no hard-coded ids), added `Header` / `Footer` components, a semantic layout (`header`, `main` with search and results `section`s, `footer`), a hint shown in the results area before the first search, a global stylesheet `src/styles/styles.css` imported in `main.tsx`, a background image and favicon reused from an earlier task (Country Search). AI review: `tsc`, tests, format, build and harness check pass; Oxlint warns that `SearchBar` exceeds `max-lines-per-function` (52 > 50); background PNG is ~1.5 MB.
- **Options considered:** plain global CSS vs CSS Modules (criteria: class-name collisions between components, ease of writing); results area as part of `App` vs a separate component (react.dev "Adding styles", Vite CSS Modules).
- **Decision & justification:**
  - Plain global CSS — "the app is small, and for now it's more comfortable and clearer for me to organize"; student understands CSS Modules prevent class-name collisions.
  - Keep both empty-city checks — "the submit guard is an extra safeguard for app logic: if someone later changes the button or removes `disabled`, an empty value still won't reach `App`."
- **Concepts explained:** `useId` vs wrapping inputs in `<label>`; Vite processes asset URLs in `index.html` and CSS during build.
- **Skills used:** /review
- **TODO:** fix the Oxlint `max-lines-per-function` warning in `SearchBar`; optionally compress the background image; next — testing-strategy decision and tests for `SearchBar`.

## 2026-12-15 — Feature 2 closed

- **Did:** Student moved the units `onChange` logic into a named `handleUnitsChange(event: ChangeEvent<HTMLSelectElement>)` (same pattern as `handleSubmit`) and removed blank lines; Oxlint, Oxfmt, tests, `tsc` and harness check all clean. Feature 2 requirements met (storing units with a saved location comes with Feature 4).
- **Options considered:** extract the handler into a named function vs a separate component (criteria: readability, what the line-count rule actually measures).
- **Decision & justification:** Named handler — "same pattern as `handleSubmit`, so the linter is satisfied." Background image will be optimized before deploy — Deferred by student, revisit before deployment.
- **Concepts explained:** nested handlers still count toward the component's line count — the warning was resolved mostly by removing blank lines; if the component grows, extract markup into a subcomponent or move pure functions outside the component.
- **Skills used:** /review
- **TODO:** optimize `bg.png` before deploy; next — testing-strategy decision and tests for `SearchBar`.
