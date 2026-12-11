---
title: "NIS2 Compliance: the complete guide for companies in Romania"
description: "A step-by-step technical guide to NIS2 compliance: the 10 Article 21 measures mapped to concrete controls (MFA, Conditional Access, Intune, immutable backup, Fortinet segmentation, SIEM), reporting duties and an implementation plan."
date: 2026-12-11
category: "NIS2 Compliance"
tags: ["nis2", "compliance", "dnsc", "article-21", "implementation", "guide"]
---
The NIS2 Directive moved cybersecurity out of the realm of recommendations and into legal obligations, with management accountability and penalties proportional to turnover. For many companies in Romania, the question is no longer *whether* they fall under the directive, but *how* to get from a legislative text to a set of implemented, documented controls.

This article is the technical reference guide we use in our compliance projects. It covers applicability, the ten categories of measures in Article 21 — each mapped to concrete controls you can implement in a Microsoft 365 + Fortinet environment — the reporting duties, management accountability and a phased work plan. For a short overview and a free self-assessment checker, see our [dedicated NIS2 page](/en/nis2/).

## 1. Who falls under NIS2

Applicability is set by two cumulative conditions: the **sector** (Annexes I and II of the directive) and the **size** (medium and large entities, i.e. from 50 employees or EUR 10 million turnover/balance sheet). Their combination yields *essential entities* and *important entities* — the same security measures, a different supervision regime (proactive vs. reactive).

The size threshold has exceptions that catch small firms too (electronic communications providers, trust services, TLD registries, sole providers of essential services). And even if you don't fall under it directly, the supply-chain security obligation in Article 21 passes the requirements down to you through large customers. We detail the criteria in [“I'm a medium company — do I need NIS2?”](/en/blog/companie-medie-am-nevoie-de-nis2/) and [“NIS2 for small businesses”](/en/blog/nis2-firme-mici-de-unde-incepi/).

In Romania the competent authority is the **National Cyber Security Directorate (DNSC)**, and the transposition was done through **GEO no. 155/2024**, which also includes the duty to register affected entities.

## 2. The 10 Article 21 measures — mapped to real controls

Article 21(2) lists ten categories of technical, operational and organizational measures, proportional to risk. The legal text is deliberately technology-neutral; below we translate it into concrete controls, the way we implement them in a typical Romanian SME environment.

### (a) Risk analysis and information system security policies

The foundation of the whole program. Concretely:

- A **risk register** with probability × impact scoring for each critical asset, reviewed at least annually and on major changes.
- An **information security policy** approved by management (not just IT), with objectives, roles and named responsibilities.
- A **methodology** aligned to a recognized framework (ISO/IEC 27001, NIST CSF or the CIS controls) so you don't reinvent risk classification.

### (b) Incident handling — detection, response, documentation

Without visibility there is no detection. The technical layer:

- **EDR/XDR** on all workstations and servers (Microsoft Defender for Endpoint or equivalent), not just signature antivirus.
- **Log centralization** into a SIEM. On Fortinet infrastructure, [FortiAnalyzer aggregates and correlates FortiGate logs](/en/blog/fortianalyzer-vs-syslog/), and [FortiSIEM](/en/blog/ce-este-fortisiem/) adds multi-source correlation and alerting.
- A written **incident response plan**: who decides isolation, who communicates, who preserves evidence. Tested through at least one tabletop exercise a year.
- **Triage** — manual or automation-assisted — so you don't drown in alerts. See [what a full chain from firewall to AI incident triage looks like](/en/blog/infrastructura-nis2-detectie-triaj-ai/).

### (c) Business continuity: backup, crisis management, recovery

This is where most companies fail during a ransomware attack. The technical minimum:

- The **3-2-1 rule**: three copies, on two media types, one off-site.
- **Immutable backup** — a copy that cannot be deleted or encrypted even by a compromised administrator. [Why immutability is the only copy that survives an attack](/en/blog/backup-imutabil-ransomware/) we cover separately; in practice we use Veeam repositories with immutability or WORM storage on NAS.
- **Microsoft 365 backup** — Microsoft replicates, but does not back up for you. The [shared responsibility model](/en/blog/microsoft-365-backup-responsabilitate-partajata/) leaves recovery after deletion or ransomware to the customer.
- **Documented restore testing**, with defined RTO/RPO. An untested backup is not a backup. Implementation details are on the [Backup & continuity page](/en/servicii/backup/).

### (d) Supply chain security

- Security questionnaires for suppliers with access to data or network.
- Contractual clauses: short incident-notification deadlines, right to audit, minimum security requirements.
- Segmentation of supplier access (dedicated VPN, isolated VLAN, named accounts with MFA).

### (e) Security in acquisition, development and maintenance + vulnerability management

- **Patch management** with windows and deadlines (e.g. critical within 14 days), tracked centrally through Microsoft Intune / WSUS / RMM.
- Periodic **vulnerability scanning**, internal and external, with remediation prioritized by CVSS and real exposure.
- **Hardening** to CIS/BSI standards on workstations and servers — a baseline applied through policy, not by hand.

### (f) Assessing the effectiveness of measures

- **Internal audits** and periodic penetration tests.
- Measurable **metrics**: MFA coverage, percentage of compliant devices, patch age, mean time to restore.
- A continuous improvement cycle (Plan-Do-Check-Act), not a one-off tick-box.

### (g) Cyber hygiene and staff training

- Periodic anti-phishing training + **simulated phishing** campaigns. The human factor remains vector number one; see [the 7 warning signs of a phishing email](/en/blog/cum-recunosti-email-phishing-7-semnale/).
- Basic hygiene: strong passwords, screen locking, least privilege.

### (h) Cryptography and encryption policies

- **Encryption at rest**: BitLocker with TPM on workstations and laptops, encryption on servers and backups.
- **Encryption in transit**: enforced TLS 1.2+, IPsec VPN for site links — see [how to configure a site-to-site IPsec tunnel on FortiGate](/en/blog/vpn-ipsec-site-to-site-fortigate/).
- Key and certificate management.

### (i) Human resources security, access control and asset management

- An up-to-date **asset inventory** — you don't protect what you don't know you have.
- **Role-based access control (RBAC)** and least privilege; admin accounts separate from day-to-day ones.
- **Conditional Access** (Entra ID) gating access on device compliance, location and risk level.
- **PIM** (Privileged Identity Management) for admin roles — just-in-time activation, with justification and limited duration.

### (j) Multi-factor authentication and secure communications

- **Phishing-resistant MFA** on all accounts, especially privileged ones and external access. [MFA blocks the majority of credential-based attacks](/en/blog/ce-este-mfa-autentificare-multi-factor/) — it is the best cost/benefit ratio in the whole program.
- **Network access control (802.1X)** with certificate-based RADIUS authentication (EAP-TLS), not just shared Wi-Fi passwords — each device authenticates individually, with a certificate that cannot be stolen by phishing. See [why RADIUS server authentication is worth it](/en/blog/autentificare-radius-beneficii/).
- ASR rules in Microsoft Defender that block common execution vectors — see [what ASR rules are and how to enable them](/en/blog/reguli-asr-microsoft-defender/).
- Network segmentation with per-zone policies, not a flat network. [Segmentation on FortiGate with VLANs and policies](/en/blog/segmentare-fortigate-vlan-politici/) stops lateral movement in case of compromise.

## 3. Reporting duties (Article 23)

For a **significant incident**, NIS2 imposes a strict notification timeline to the DNSC:

| Deadline | What is submitted |
|---|---|
| **24 hours** | Early warning — flagging the incident |
| **72 hours** | Notification — initial assessment, severity, impact, indicators of compromise |
| **1 month** | Final report — detailed description, root cause, remediation measures |

To be able to meet a 24-hour deadline you need working detection *before* the incident: centralized logging, alerting and a plan that clearly says who notifies and how. Without that layer the deadline is impossible to meet.

## 4. Management accountability and penalties

NIS2 draws a clear line: **management bodies approve the measures, oversee implementation and attend specialist training**. Accountability can no longer be delegated entirely to IT. Penalties for essential entities can reach **a maximum of EUR 10 million or 2% of global annual turnover** (EUR 7 million or 1.4% for important entities) — in addition to supervisory measures and, in some cases, temporary suspension of certifications or management functions.

## 5. Implementation plan, in the right order

1. **Determine applicability in writing** — NACE code, sector from the annexes, size. Document the conclusion, whatever it is.
2. **Register with the DNSC**, if you fall under the directive.
3. **Inventory the assets** — servers, workstations, SaaS, privileged accounts, suppliers with access.
4. **Run a gap assessment** against the ten categories in Article 21. A [free self-assessment checker](/en/nis2/) gives you an indicative score in minutes.
5. **Prioritize by risk**, not by list. MFA everywhere, tested immutable backup, network segmentation and a response plan cover most of the real exposure with the least effort.
6. **Implement technically** — baselines through policy (Intune, GPO, Fortinet), not manual per-device configuration.
7. **Formalize** — written policies, named owners, training, logs. Compliance is demonstrated with documents.
8. **Measure and improve** — periodic audit, metrics, PDCA cycle.

## Conclusion

NIS2 does not demand exotic technology, but mature cyber hygiene, applied consistently and **demonstrable with evidence**. The difference between a compliant company and an exposed one lies not in a particular product, but in the fact that the measures are implemented, tested and documented — not merely intended.

The real difficulty is resources: few medium companies have the internal time and specialization to run, in parallel with daily operations, an applicability analysis, a gap assessment, the technical implementation on Microsoft 365 and Fortinet and the related documentation. This is where a partner who has already been through this process with similar organizations comes in. If you want to see where you stand today, start with the [free NIS2 checker](/en/nis2/) or request an audit on the [cybersecurity page](/en/servicii/cybersecurity/).
