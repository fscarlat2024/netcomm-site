---
title: "Zero Trust in practice: Conditional Access in Entra ID"
description: "What Zero Trust actually means, without the buzzwords, and how to implement it with Conditional Access in Microsoft Entra ID: the essential policies, conditions, break-glass accounts and gradual rollout — aligned with NIS2."
date: 2026-12-16
category: "Cybersecurity"
tags: ["zero-trust", "conditional-access", "entra-id", "identity", "mfa", "nis2"]
---
"Zero Trust" has become a marketing term, but the idea behind it is simple and real: **you trust nothing implicitly**, not even what is already inside the network. Every access request is verified — who you are, from what device, from where, under what conditions — before it is granted, and only to the strict minimum. The old model, the "trusted perimeter" (once inside the network, you have access to everything), died with remote work and the cloud.

On Microsoft 365, the engine that enforces Zero Trust at the identity level is **Conditional Access** in Entra ID. Here's how it looks in practice.

## The principle: identity is the new perimeter

When data lives in the cloud (Exchange, SharePoint, Teams) and users connect from anywhere, the edge firewall is no longer the boundary. **Identity becomes the perimeter.** Conditional Access evaluates every authentication and applies rules of the form: *if* (user / app / device / location / risk), *then* (allow / require MFA / require compliant device / block).

## The essential Conditional Access policies

A baseline set we implement in every tenant:

- **MFA for all users.** The first and most important. Without it, a stolen password is enough. See why and how in [what MFA is](/en/blog/ce-este-mfa-autentificare-multi-factor/).
- **Mandatory MFA for administrators**, no exceptions — privileged accounts are the primary target.
- **Blocking legacy authentication.** Old protocols (IMAP, POP3, Basic Auth) don't support MFA and are attackers' preferred path. They are blocked outright.
- **Require compliant device.** Access to data only from managed, compliant devices — exactly the link to [hardening through Intune](/en/blog/intune-hardening-windows/). A personal or compromised laptop is blocked.
- **Location restrictions.** Blocking or extra MFA for sign-ins from outside the countries you operate in.
- **Risk-based policies** (with Entra ID P2): if Microsoft detects a risky login (anonymous IP, impossible travel), it automatically requires MFA or a password change.

## Break-glass: the account that must not get locked out

A classic trap: you apply a policy that's too strict and lock yourself out of your own tenant. That's why any correct implementation includes **two "break-glass" accounts** — emergency, cloud-only accounts with long passwords kept in a physical safe, **excluded from Conditional Access policies**. They are the safety net if a policy is applied incorrectly.

## Gradual rollout: Report-only first

Never enable a new policy straight to "enforce" on all users. The correct order:

1. **Report-only** — the policy runs and records what it *would* have done, without blocking anything. You see the real impact in the logs.
2. **Pilot** — apply to a small group of test users.
3. **Production** — gradual expansion, with the necessary exclusions documented.

This way you catch the legitimate cases that would have been blocked (an app using legacy auth, an automated service) before they affect anyone.

## The link to NIS2

Article 21 requires access control and multi-factor authentication. Conditional Access is not just MFA — it's the framework that ties identity, device and context into a per-request access decision. Together with [certificate-based RADIUS for the network](/en/blog/autentificare-radius-beneficii/) and [endpoint hardening](/en/blog/intune-hardening-windows/), it forms the access layer of a [complete NIS2 architecture](/en/blog/ghid-conformitate-nis2-firme/).

## Conclusion

Zero Trust is not a product you buy, but a principle you apply: always verify, grant the minimum necessary, don't assume trust because someone is "inside." Conditional Access turns it into concrete rules on Microsoft 365 — and the difference between a tenant with and without these policies is usually the difference between a stolen password that goes nowhere and one that opens the whole company.

We can design and apply your Conditional Access policy set, with break-glass and gradual rollout — [cybersecurity page](/en/servicii/cybersecurity/).
