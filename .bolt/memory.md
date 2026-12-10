# Project memory

## Product intent & audience

- KindSwipe: social-impact web app connecting people who need help paying genuine bills with willing donors.
- **Frontend-only prototype** (Vite + React + TS + Tailwind); no backend, database, or payments — deliberate scope.
- Roles: Beneficiary, Donor, Admin; role-based dashboards, navigation, and an authenticated demo flow.
- Full page suite built: landing, role selection, auth (login/registration), "How It Works", donor dashboard (Discover Requests, My Pledges, support summary/graph), beneficiary suite (overview, requests, create, details, notifications, profile), admin suite (dashboard, requests, review, users, reports, notifications, profile).
- All data is fictional in-memory mock data; state resets on reload — accepted.
- Ethical constraint: never claim any request is "verified" or "funded"; no fake payment flows; approvals are visual-only with explicit preview notices. No fake statistics (Reports page intentionally empty).

## Brand personality & voice

- Trustworthy, warm, community-oriented; honestly labels prototype/preview nature of all actions (e.g., "Preview only — nothing was saved").
- Discovery screens state privacy stance: only general city shown, never addresses/identities/contact details; expressing interest moves no money.
- Financial figures always framed as pledged intentions, never donations made.
- Auth pages carry the same honesty: demo-only disclaimers, visible placeholder credentials, no claims of real accounts; registration confirmation page includes a small "no account was stored" notice.

## Visual design & UX direction

- Light theme; teal `#0D9488` primary, blue `#2563EB` secondary; white / very light grey backgrounds.
- Inter (body), Sora (display); rounded cards, subtle shadows; Lucide icons; fade/slide micro-animations.
- Mobile-first responsive: sidebars collapse to drawer; tables become cards; auth pages responsive.
- Reusable UI kit under `@/components` (Button, cards, BillRequestCard, StatusBadge, EmptyState, progress bars, navbar, footer, dashboard shell, modals, FAQ accordion).
- Patterns to keep: tabbed auth, stats/overview cards, category pickers, search, filter pills, status badges, activity feeds, five-step status timelines, friendly empty states, preview-confirmation screens with loading→confirmation states.
- Landing section order: hero → how-it-works → FAQ → stories → CTA/footer.
- Contact info: placeholder card with "email to be configured" wording; never invent a real email.
- Charts: hand-rolled responsive SVG, teal/blue themed; tooltips with month + ₹ amount + count; interest-only actions shown as blue markers, never summed as money.
- Auth pages: "Selected role" banner with role icon + "Switch role" button; show/hide password, remember me, forgot-password link, Create Account link, cross-role switch option.

## Decisions, constraints & rationale

- Routing added for functional navigation; all sidebar links route correctly.
- Dashboard suites are folders of per-page views; landing page and dashboards approved — do not redesign; new work slots into existing patterns.
- Categories standardized to Medical / Education / Electricity–Utility / Emergency / Other; currency ₹; locations are Indian cities (Mumbai, Delhi, Bengaluru, Pune, Chennai, Hyderabad) — shared fixtures across roles.
- Donor pledge model: `DonorContext` records carry ₹ amount, date, status `active`/`completed`/`interest-only`; summary cards + graph derive from same shared context; interest-only excluded from money sums; disclaimer states amounts are pledged intentions.
- Admin stats labeled fictional; supporting documents only on admin review screens, never donor-facing; admin footer notes permissions enforced later on backend.
- **Auth flow (current)**: Landing → Explore Roles → pick Beneficiary/Donor → role-aware login page (never straight to dashboard). Role comes only from the Explore Roles selection and is reused throughout — **no second role-selection/confirmation step** (removed in `src/pages/AuthPage.tsx`, the only file touched in the latest change).
- Registration is a single form; Create Account → success confirmation view (same auth card style): role-coloured check icon, heading "Your account is ready!", welcome message using entered name, summary card with account role (role icon), name, email as entered, prominent "Continue to Dashboard" button routing by role.
- Login flow unchanged in design; successful demo login routes directly to the matching role dashboard.
- Demo credentials shown on auth pages (e.g., `beneficiary@kindswipe.demo` / `demo1234`); invalid logins show clear errors.
- `RequireRole.tsx` guards: no session → redirect to that role's login with "please log in" message; wrong role → friendly cross-role notice linking back to own login; separate admin guard.
- `AppContext` session records name/email/role in memory only; **no passwords stored anywhere** (no localStorage/sessionStorage); logout clears session and returns to landing page; admin not offered as public registration role.
- Separate admin entry point at `/admin/login` with own demo credentials, unreachable from public role selection.
- Auth structure shaped for later real auth provider integration.
- Old swipe-left/right donor gesture removed in favor of filtered card grid; can be re-added on request.

## Open questions & assumptions

- Real auth, database, payments, admin permissions, audit trail, verification workflows — future phases, undecided.
- Beneficiary verification model undefined; admin queue is a placeholder.
- Real contact email needs configuration.
- Whether progress bars/funding amounts tie to real payment logic — TBD.
- Sample testimonials: replace with consented ones or remove — undecided.
- Whether the removed swipe interaction should return — user can request.
- Assumption: Inter/Sora fonts, drawer sidebar, ₹/Indian-city fixtures are the intended long-term foundation.
- Sessions are memory-only: refresh signs out; acceptable for prototype until a real provider is chosen.