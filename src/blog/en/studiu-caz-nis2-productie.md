---
title: "Case study: NIS2 compliance for a manufacturing company"
description: "How we took a medium manufacturing company from a red-zone gap assessment to demonstrable NIS2 compliance: the technical controls implemented on Microsoft 365 and Fortinet, the stages and the results."
date: 2026-12-11
category: "Case study"
tags: ["nis2", "case-study", "microsoft-365", "fortinet", "backup", "compliance"]
---
*Anonymized case study, based on a real NIS2 compliance project. The client's identifying details have been omitted; the technical details reflect the actual implementation.*

## The context

The client is a **manufacturing company in Romania**, with roughly 120 employees and two sites, classifiable as an **important entity** under NIS2 (Annex II sector, above the size threshold). The trigger was not the regulator, but a **security questionnaire** received from a large customer in the supply chain, with a two-week deadline and a list of requirements the company could not tick off.

The starting technical situation was typical for a company that had grown organically: Microsoft 365 used only for email and files, with no security configuration; a flat network, no segmentation; an unverified local backup; basic antivirus; zero security documentation.

## Starting point: the gap assessment

We began with an asset inventory and a **gap assessment** against the ten categories in Article 21. The main findings:

- **Identity:** MFA inactive on most accounts; admin accounts also used for daily work; no conditional access control.
- **Endpoint:** non-compliant workstations, no disk encryption, no ASR rules, inconsistent firewall policies.
- **Backup:** a single local copy, no immutability, no backup for Microsoft 365 data, restore never tested.
- **Network:** a single L2 zone — production, offices, servers and IoT devices in the same broadcast domain, with no barriers against lateral movement.
- **Detection & response:** un-aggregated logs, no alerting, no incident response plan.
- **Governance:** no written policy, no DNSC registration, management not formally involved.

The self-assessment score placed the company firmly in the **red zone**.

## What we implemented

We prioritized by risk, not by the legal list, and applied the controls through centralized policy rather than manual per-device configuration.

### Identity and access (Entra ID)

- **MFA** enforced on all accounts via Conditional Access, with phishing-resistant methods on privileged accounts.
- **Conditional Access**: access gated on device compliance and location; blocking of legacy authentication protocols.
- **Admin accounts separated** from regular ones; cloud-only **break-glass** accounts, excluded from policies and monitored.
- **PIM** for privileged roles — just-in-time activation, with justification and limited duration.

### Endpoint (Microsoft Intune)

We applied a hardening baseline through Intune policies, including:

- **BitLocker** with TPM on all workstations and laptops, with recovery-key escrow.
- **ASR rules** in Microsoft Defender to block common execution vectors (Office macros, obfuscated scripts, suspicious child processes).
- **Microsoft Defender** with cloud protection, network protection and Tamper Protection.
- Consistent **firewall and configuration policies**, plus a **Compliance Policy** that flags non-compliant devices — then tied into Conditional Access.

### Backup and continuity

- **Microsoft 365 backup** (Exchange, SharePoint, OneDrive, Teams) with Veeam, covering the gap left by the shared responsibility model.
- An **immutable repository** / WORM storage, so the backup copy cannot be deleted or encrypted even by a compromised admin account.
- Alignment to the **3-2-1 rule** and **documented restore testing**, with RTO/RPO defined together with the client.

### Network (Fortinet)

- **VLAN segmentation** on FortiGate: separate zones for offices, production/OT, servers, management and IoT devices.
- **Per-zone firewall policies** with least privilege between segments, stopping lateral movement.
- **802.1X network access control** with certificate-based RADIUS authentication (EAP-TLS), so only authorized devices connect — not anyone who has the Wi-Fi password.
- Secure site-to-site access via **IPsec VPN**.

### Detection, response and governance

- **Log centralization** on FortiAnalyzer, with visibility into traffic and security events.
- A written **incident response plan**, with roles and the DNSC notification flow (24h / 72h / 30 days).
- **Security policies** approved by management, anti-phishing training and **DNSC registration**.

## The results

- The NIS2 self-assessment score moved from the **red zone to the green zone**, with evidence for each Article 21 category.
- The company was able to **complete and pass the large customer's security questionnaire** — turning a potential loss of contract into a commercial advantage.
- The major risk of total data loss disappeared: immutable, tested backup, including for Microsoft 365.
- The attack surface shrank significantly: MFA everywhere, encrypted and compliant workstations, segmented network, legacy protocols blocked.
- Management now holds **compliance documentation** it can present to an inspection or to a partner — not promises, but evidence.

## The lesson

None of the measures were exotic. The difficulty was not conceptual, but one of **coordinated execution**: running in parallel, within a few weeks and without interrupting production, an applicability analysis, a gap assessment, the technical implementation on Microsoft 365 and Fortinet and the related documentation.

If your company has received — or expects to receive — such a security questionnaire, the best first step is an honest assessment of the current state. Start with the [free NIS2 checker](/en/nis2/), read the [complete compliance guide](/en/blog/ghid-conformitate-nis2-firme/) or request an audit on the [cybersecurity page](/en/servicii/cybersecurity/).
