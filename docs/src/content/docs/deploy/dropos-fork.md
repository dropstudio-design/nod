---
title: DropOS fork operations
description: Build and update the DropOS-themed Nod deployment without losing upstream changes.
sidebar:
  hidden: true
---

This repository is a small Apache-2.0 fork of `n8n-io/nod` for internal DropOS use. It retains upstream attribution and notices.

## DropOS patches

- `NOD_FRAME_ANCESTORS` permits only explicitly listed HTTPS origins to frame Nod. The default remains blocked.
- `?theme=dropos` selects the DropOS command-console theme, including chat, work, connections, memory, Vault, usage, settings and onboarding. Normal Nod presentation is unchanged.
- On a `dropstudio.design` host, `?embed=panel` hides Nod navigation for the DropOS agent panel. Other hosts cannot activate this mode.
- An authenticated embedded workspace sends a versioned `nod:ready` message only to a verified HTTPS DropOS parent origin derived from its referrer. The parent also checks the exact Nod origin and iframe window.

The DropOS parent and Nod must use HTTPS hosts belonging to the same site for cookies in the embedded panel. When framing is explicitly configured on a hosted HTTPS server, its access cookie uses `Secure; SameSite=None` so the browser can return that session inside the iframe. Other installations retain `SameSite=Strict`. Host, Origin and cross-site request checks remain in force. Cloudflare Access must allow both hosts. This mode does not bypass Nod's own authentication or trust checks.

## Update from upstream

```bash
git fetch upstream --tags
git switch dropos-integration
git rebase <new-nod-release-tag>
pnpm install --frozen-lockfile
pnpm run check
pnpm exec vite build
git push --force-with-lease origin dropos-integration
```

Review changes to access control, session cookies, app layout, theming and deployment on every rebase. Do not rebase or deploy automatically when a release appears. If the patches no longer apply, stop and adapt them deliberately.

`dropos-integration` is a rebased integration branch, so use `--force-with-lease`, never a plain force push. Release deployment uses the resulting immutable commit SHA, not `latest`.

## Images

`.github/workflows/dropos-images.yml` builds the server, browser and workspace on GitHub-hosted runners and pushes them to GHCR. The droplet pulls SHA-tagged images; it does not build them.

Server, browser and workspace images must be deployed from the same SHA. Keep Nod's own configuration and database backups separate from DropOS backups, and include the Vault key in recovery material.
