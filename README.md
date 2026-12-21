# Angular Main Demo App

## Architecture Overview

This repository is structured as a modular Angular application with clear separation between core framework concerns, feature domains, shared utilities, and a reusable UI library.

- Layout and responsive structure backbone: Bootstrap 5
- Enterprise UI component engine: PrimeNG 21
- UI abstraction layer: `src/app/@ui-kit` reusable Angular UI library (built on top of PrimeNG)
- Backend integration target: PHP services
- Local API development option: `proxy-mock-server`

The key architectural goal is to keep feature modules independent from direct PrimeNG coupling by consuming `@ui-kit` components wherever possible.

## Directory Architecture

```text
src/
	app/
		@core/               # Singleton services, guards, interceptors, app-wide providers
		@features/           # Business/domain feature modules (dashboard, leave, project, user, ...)
		@shared/             # Shared components, directives, pipes, utility services
		@state/              # Application state entry points and state wiring
		@ui-kit/             # Reusable UI component library wrapping PrimeNG
		@utils/              # Common models, enums, constants, helper utilities
		error-page*/         # Error handling pages (unauthorized, not-found, generic)
	assets/                # Static assets, i18n files, app configuration files
	environments/          # Environment configurations
	styles/                # Global/demo/layout styles

proxy-mock-server/       # Local mock/proxy server for API development and testing
tests/                   # End-to-end tests
tests-examples/          # Example Playwright test scenarios
```

## UI Strategy: Bootstrap + PrimeNG + UI-Kit

### Bootstrap 5 as Foundation

Bootstrap 5 provides the base grid, spacing, responsive behavior, and utility-first structure for consistent layout composition.

### PrimeNG 21 for Rich Components

PrimeNG 21 is used for advanced enterprise UI patterns and widgets.

### `@ui-kit` as Reusable UI Library

The `src/app/@ui-kit` layer wraps PrimeNG usage behind project-owned Angular components (button, input, select, table, modal, pagination, etc.).

This approach enables:

- Consistent design language across all feature modules
- Reduced UI duplication and easier maintenance
- A design-system-independent architecture where PrimeNG can be replaced or evolved with lower impact on feature code

The main layout uses a collapsible sidebar on desktop and a modal navigation drawer below
992px. On mobile, use the close button, backdrop, or Escape to dismiss it; selecting a
navigation link also closes it. Keyboard focus stays inside the open drawer and returns to
the navigation toggle when it closes.

Feature modules should consume `@ui-kit` components first, instead of using PrimeNG components directly.

## Backend Integration (PHP)

The frontend is designed to integrate with PHP backend services through typed service layers inside feature/core modules.

To keep frontend architecture backend-agnostic:

- Encapsulate API calls in service/adapters
- Keep view components focused on UI/state binding
- Avoid leaking backend-specific response handling into reusable UI components

## Local Development with proxy-mock-server

For local development and API simulation, `proxy-mock-server` can be used to mock backend responses without depending on live PHP environments.

Typical flow:

1. Start Angular app from repository root
2. Start `proxy-mock-server` from its own directory
3. Point frontend API calls to mock/proxy endpoints as needed for feature development and testing

### Development-only mock authentication

`mockAuthentication` is enabled in `src/environments/environment.ts` so guarded pages can be
opened with a hard-coded demo administrator (user ID and role ID `1`) without logging in.
A banner marks this mode. Set it to `false` and restart the dev server to use normal login and
guards. Production explicitly disables it, and the mock is also blocked when `production` is true.

This only bypasses the Angular authentication and administrator guards; it does not authenticate
with the PHP API or mock page data. API calls still target the configured backend and can fail or
modify data if that backend permits them. Mock mode does not send an existing app token, and API
401/403 responses do not redirect away from the page. Use a disposable backend or mock server.

## Common Commands

From repository root:

```bash
npm install
npm start
npm test
npm run test:ui-kit
```

From `proxy-mock-server`:

```bash
npm install
npm start
```

## Translation catalogs

Translation files in `src/assets/i18n` use BCP 47 locale tags, such as `en-US`, `es-419`,
`zh-Hans`, and `zh-Hant`. Existing saved preferences using underscores (`en_US`, `es_US`, and
`bn_IN`) are migrated automatically. The English (US), Spanish (US), and Bengali (India)
catalogs retain their existing content.

The other requested locales contain **English placeholder text**, not translations. The language
switcher marks them accordingly. To translate a locale, update its JSON values while preserving
keys and interpolation placeholders such as `{{ firstName }}`; then set its `englishFallback`
entry to `false` in `LANGUAGE_LIST`. Arabic is only an English placeholder: right-to-left layout
and Arabic translations have not been implemented.

The shared language selector can be added to a header with
`<app-language-switch buttonClass="btn-header-action"></app-language-switch>`. It uses Bootstrap's
dropdown JavaScript and supports optional icon, text, tooltip, and class inputs. Selecting a
language saves the preference and reloads the page.

## Google sign-in learning demo (PHP 5.6)

The login page can display a Google profile using the standalone example in
`examples/php56-google-login/google-auth.php`. This is an **isolated learning demo**, not an
application login: it does not issue the PHP API's existing token, assign roles, or unlock
protected pages. Password login is unchanged. The demo is hidden in production builds.

**PHP 5.6 is end-of-life and insecure for production.** Migrate to a supported PHP version and
use a maintained OAuth/OIDC library before implementing real authentication. The example uses
PHP sessions, cURL, OpenSSL and JSON; it is not a production-ready auth backend.

### Setup

1. In Google Cloud, configure the OAuth consent screen and create a **Web application** OAuth
   client. Add your Google account as a test user if the consent screen requires it.
2. Copy `examples/php56-google-login/google-auth.php` to your PHP web root. For example, if
   served as `http://localhost/ci-emp-portal-api/google-auth.php`, register that exact URL as
   the client's authorized redirect URI. Google permits HTTP for localhost development; use
   HTTPS for real deployments.
3. Configure these environment variables **for the PHP web server process**, not just the
   Angular terminal. How to set them depends on Apache/PHP configuration. Restart the server.
   Never commit your client secret or share it in chat.

   | Variable | Example |
   | --- | --- |
   | `GOOGLE_CLIENT_ID` | OAuth client ID from Google |
   | `GOOGLE_CLIENT_SECRET` | OAuth client secret from Google |
   | `GOOGLE_DEMO_CALLBACK_URL` | `http://localhost/ci-emp-portal-api/google-auth.php` |
   | `GOOGLE_DEMO_FRONTEND_ORIGIN` | `http://localhost:4200` |

4. Set `googleDemoUrl` in `src/environments/environment.ts` to the same PHP script URL,
   without a query string. Start Angular (`npm start`) and the PHP web server, then open
   `http://localhost:4200/auth/login`. Use `localhost` consistently in all URLs.

The demo requires working PHP session storage and a CA certificate bundle trusted by cURL.
The profile session expires after one hour. Demo sign-out clears only this session, not the
user's Google session. If the callback fails, check the redirect URI, test-user settings and PHP
error log. Browser privacy settings may block cookies; the frontend and backend must be
same-site for the sample (e.g. both `localhost`), and the configured frontend origin must match.

### What happens after clicking Google?

1. Angular navigates the browser to the PHP script. PHP generates a random, single-use `state`
   and PKCE verifier in its session, then redirects to Google with the S256 code challenge.
2. Google authenticates the user and returns a short-lived **authorization code** to PHP.
   PHP validates `state` and exchanges the code and PKCE verifier with Google over HTTPS.
   The Google client secret remains on the server; Angular never receives it or the Google token.
3. PHP calls Google's UserInfo endpoint over HTTPS using the access token received directly
   from Google. It stores the returned Google subject, name and optional email in its own demo
   session and redirects back to Angular. This example does **not** validate an ID token; it
   uses the direct server-to-server UserInfo response for this isolated profile demonstration.
4. Angular requests that profile using the PHP session cookie and displays it. The cookie
   identifies the **demo session only**; the existing app token and dashboard access are unchanged.

For interviews: OAuth 2.0 is an authorization framework; OpenID Connect adds an identity layer.
An authorization code is exchanged for tokens, an access token is for an API, and an ID token
contains identity claims. `state` binds the callback to the browser's attempt and helps prevent
CSRF; PKCE binds the authorization code to the verifier. Google’s stable `sub` identifies the
account; email can change and must not automatically link accounts. Google authentication
does not prove a user's real-world identity.

To turn this into **actual application login**, integrate it into your PHP backend: validate
identity using a maintained OIDC library (including issuer, audience, signature, expiry and
nonce as applicable), safely look up or provision an app user by provider and `sub`, apply your
account-linking and role policies, then issue the same app session/token used by your existing
`auth/authenticate` and token-validation endpoints. Never put tokens in redirect URLs. PHP 5.6
lacks modern SameSite session-cookie configuration; production also needs HTTPS, appropriate
SameSite/Secure/HttpOnly cookies, CSRF protection, rate limiting and secure session storage.

Reference: [Google OpenID Connect](https://developers.google.com/identity/openid-connect/openid-connect).
