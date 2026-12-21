# Forma — Education ERP Frontend

A modular, responsive Education ERP UI foundation built against the Education ERP Requirements Pack v1.0.

## Included in this branch
- Aurora glassmorphism application shell, desktop/tablet/mobile navigation and responsive 3D-inspired dashboard.
- Role-aware navigation and demo portal switching for platform, institution, branch, academic, student, guardian, finance, HR and specialist roles.
- Full 44-module catalogue (EDU-001–EDU-044) mapped from the supplied SRS.
- Module-specific form field definitions, client-side Zod validation, searchable record tables and local-only demo record creation.
- Central Axios client with a versioned API base path, correlation IDs, normalized API errors, pagination contracts and idempotency-key support.
- Module API adapter resource map. Resource paths are proposed from the requirements pack's illustrative API families and must be verified against the backend OpenAPI document before enabling live calls.
- PWA manifest, app icon, service worker and offline fallback. API requests are never cached by the service worker.
- GitHub Actions typecheck and production build workflow.

## Run locally
```
npm install
cp .env.example .env
npm run dev
```

## Validate
```
npm run typecheck
npm run build
```

## Important implementation boundaries
- The portal role switcher and route visibility are demo presentation controls, not an authorization boundary. Production access must be enforced by authenticated backend policies and institution/branch/relationship scope.
- Module record creation is local page state until a real API contract is configured and connected.
- The API resource map is a proposed adapter based on the requirements document. Confirm every endpoint and DTO against the backend OpenAPI specification before enabling live queries or mutations.
- The PWA caches only the application shell/static same-origin GET assets. It does not cache private API responses or support offline transactional writes.
- No production authentication, tenant isolation, live data, payment, legal compliance or deployment is claimed.
- Every React component should remain below 750 lines. Keep modules split by domain and responsibility.
