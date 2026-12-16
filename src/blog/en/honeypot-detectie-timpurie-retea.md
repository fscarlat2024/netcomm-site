---
title: "Honeypot: catching the attacker before the damage"
description: "What a honeypot is, why a trap in your network gives you the fastest possible detection, and how to use it in practice: types, VLAN placement, canary tokens and SIEM integration — aligned with NIS2."
date: 2026-12-16
category: "Cybersecurity"
tags: ["honeypot", "detection", "deception", "nis2", "siem", "blue-team"]
---
The most dangerous interval in an attack is not the moment of the breach, but the **time the attacker spends undetected inside the network** (dwell time). On average it is measured in days or weeks — enough for reconnaissance, privilege escalation and exfiltration. A honeypot attacks exactly this problem: it gives you a near-instant alarm the moment someone starts exploring the network.

Unlike most security controls, a honeypot does not try to block anything. Its job is to be a **trap** — a fake, attractive system that no legitimate user has any reason to touch. Any interaction with it is, by definition, suspicious.

## Why it works: signal without noise

The classic problem with detection is noise. A well-configured SIEM generates thousands of events a day, and separating the relevant ones takes time and expertise — which is why [alert triage](/en/blog/infrastructura-nis2-detectie-triaj-ai/) is a topic in its own right.

A honeypot flips the logic. Because no one should ever connect to it, **a single connection is already an indicator of compromise**. You don't need complex correlation or statistical models: if the honeypot was touched, someone is moving through the network where they shouldn't be. The false-positive rate tends toward zero.

## Types of honeypot

- **Low-interaction** — emulates only the services and ports (a fake SSH, RDP, SMB or web server), just enough to record the attempt. Simple to run, minimal risk, ideal for detection.
- **High-interaction** — a real, isolated system the attacker can actually "work" on. It provides rich information about techniques, but requires strict isolation and careful monitoring, or it becomes a risk itself.
- **Canary tokens** — not a server but a lure: a Word document, a `passwords.xlsx` file, a fake AWS key, or a link that, when opened, sends an alert. You place them in "tempting" spots (a file share, an admin's desktop) and they catch exactly the attacker hunting for data.

For most companies, the most effective combination is **low-interaction on the network + a few canary tokens on shares and on privileged workstations**.

## Where to place it

A honeypot's value comes from placement. A few principles:

- **In the internal segments**, not at the edge. A honeypot exposed to the internet only catches background automated scans (noise). One placed in the office VLAN or next to the servers catches **lateral movement** — the phase where an attacker already inside is hunting for targets. This ties directly to [VLAN segmentation](/en/blog/segmentare-fortigate-vlan-politici/): without segmentation, there is no "lateral movement" to detect.
- **With attractive names.** `backup-sql-01`, `fileserver-finance`, `admin-pc` — names that draw the attention of an attacker doing reconnaissance.
- **Across multiple zones.** A honeypot in each critical segment (production/OT, servers, management) tells you not just *whether*, but also *where* the attacker is moving.

## Integration with alerting and response

A honeypot without an alert is useless. Every touch must immediately generate a notification to the security team and an entry in the [SIEM](/en/blog/ce-este-fortisiem/), where logs are already centralized (on Fortinet infrastructure, through [FortiAnalyzer](/en/blog/fortianalyzer-vs-syslog/)). Ideally the alert also triggers an action: automatic isolation of the source, a ticket, an escalation.

Because the signal is so clean, the honeypot is also an excellent **trigger for the incident response plan** — exactly the kind of detection you need to meet NIS2's 24-hour notification deadline.

## NIS2 relevance

Article 21 of NIS2 requires incident handling — detection, response, documentation. A honeypot does not replace EDR, the firewall or the SIEM, but it adds a detection layer with the **best signal-to-noise ratio** in the whole defensive arsenal. We detail how all the pieces fit together in the [complete NIS2 compliance guide](/en/blog/ghid-conformitate-nis2-firme/).

## Conclusion

A honeypot is one of the cheapest and most elegant forms of detection: a silent trap that produces no false positives and tells you exactly when someone is moving where they shouldn't. It is not a replacement for the rest of your measures, but their multiplier — the layer that turns "we were attacked three weeks ago" into "we caught the attacker within the first hour."

If you want to see what a full detection infrastructure looks like, from firewall to honeypot and triage, see the [cybersecurity page](/en/servicii/cybersecurity/) or ask us for an assessment.
