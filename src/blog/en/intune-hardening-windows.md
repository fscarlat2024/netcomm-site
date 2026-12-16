---
title: "Intune: hardening Windows from scratch, through policy"
description: "How to secure every Windows workstation in the company centrally, through Microsoft Intune — BitLocker, ASR rules, firewall, Defender, Compliance Policy and Conditional Access — a baseline applied through policy, not by hand, aligned with NIS2."
date: 2026-12-16
category: "Microsoft 365"
tags: ["intune", "hardening", "windows", "mdm", "bitlocker", "nis2"]
---
Securing workstations is not done by configuring each laptop by hand — it doesn't scale, it isn't consistent, and it leaves no proof. It's done through a **central baseline, applied via policy**, that propagates automatically to every device and stays enforced. On Windows, the tool for this is **Microsoft Intune**. Below is the hardening baseline we implement, with a direct role in [NIS2](/en/blog/ghid-conformitate-nis2-firme/) compliance.

## Why through policy, not by hand

A device managed through Intune receives its security settings at enrollment and re-applies them periodically. If a user (or an attacker) changes a setting, Intune reverts it to the required state. On top of that, you get **proof of compliance** — a report showing how many workstations meet the baseline, exactly what an audit asks for. Manual configuration gives you none of these guarantees.

## 1. Encryption: BitLocker with TPM

The first measure, and a mandatory one for NIS2: disk encryption. Through Intune (Endpoint security → Disk encryption) you enable **BitLocker with TPM**, XTS-AES 256, and — crucially — **escrow of the recovery keys** in Entra ID. This way a lost or stolen laptop doesn't mean exposed data, and the keys are never lost.

## 2. ASR rules (Attack Surface Reduction)

The ASR rules in Microsoft Defender block the common vectors through which malware gets in — Office macros launching processes, obfuscated scripts, suspicious child processes, execution from email. They are among the most effective controls relative to effort. We cover them separately in [what ASR rules are and how to enable them](/en/blog/reguli-asr-microsoft-defender/); through Intune they are applied first in **Audit** mode, then **Block**, so you don't break legitimate applications.

## 3. Microsoft Defender + Tamper Protection

Antivirus alone is no longer enough, but it remains a layer. Through Intune you enable cloud-delivered protection at the High level, network protection, PUA protection and — critically — **Tamper Protection**, which stops malware from disabling Defender. On workstations without dedicated EDR, this behavioral baseline makes the difference.

## 4. Firewall and configuration profile

A Configuration Profile applies the baseline settings: **Defender Firewall enabled on all profiles** (Domain, Private, Public) with inbound set to Block, SmartScreen, UAC, password and screen-lock policies, disabling legacy authentication protocols (NTLMv1/LM), USB storage control. It's the equivalent of applying CIS hardening standards, but through MDM.

## 5. Compliance Policy — verifying it's all applied

This is where many deployments stop too early. A **Compliance Policy** periodically verifies that the device actually meets the requirements (BitLocker on, antivirus running, Secure Boot, minimum OS version) and marks as *non-compliant* any workstation that doesn't. Without this step, you don't know whether the policies actually applied — you only know you sent them.

## 6. The link to access: Conditional Access

The step that closes the loop: tie the Compliance Policy to **Conditional Access** in Entra ID. The rule becomes simple and powerful — only a **compliant, managed** device can access company data (Exchange, SharePoint, Teams). A non-compliant, personal or compromised laptop is blocked automatically. Combined with [MFA](/en/blog/ce-este-mfa-autentificare-multi-factor/), access to data now depends on "who you are" and "from what device," not just on a password.

## The correct implementation order

1. Enroll devices (Entra ID Join + auto-enrollment).
2. Configuration Profile + BitLocker + Defender + Firewall.
3. ASR rules in **Audit**, then **Block**.
4. Compliance Policy — first without blocking, to see the real state of the fleet.
5. Conditional Access tied to compliance, rolled out gradually (pilot → production).

This order avoids accidentally locking users out and gives you visibility before enforcement. What the whole program looks like at a real company we describe in the [NIS2 compliance case study](/en/blog/studiu-caz-nis2-productie/).

## Conclusion

Hardening through Intune turns endpoint security from a collection of manual, inconsistent, unprovable settings into a central, self-applied, auditable baseline. Each of the six layers covers a NIS2 requirement, and together they drastically reduce your fleet's attack surface.

We can build and manage this baseline for you, with compliance reports — [cybersecurity page](/en/servicii/cybersecurity/).
