# API Layer Conventions

## Flow

`page/component -> module hook -> module service -> httpClient`

## Responsibilities

- `httpClient`: Axios instance, shared config, interceptors, and normalized errors.
- `request-context`: request headers from auth context (`x-player-profile-id` for now).
- `services`: domain HTTP functions only (no UI state).
- `hooks`: loading/error/data orchestration for UI consumption.

## Current header strategy

- Active header: `x-player-profile-id`.
- Source of truth: `AuthContext.user.profileId`.
- Future: extend `request-context.ts` with role-specific headers.

## Migration rule

No page should call Axios directly. Pages should use feature hooks.
