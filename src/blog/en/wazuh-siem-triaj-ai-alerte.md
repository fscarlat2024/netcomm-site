---
title: "Wazuh + AI triage: an open-source SIEM that translates your alerts"
description: "How to build a detection platform with Wazuh (open-source SIEM/XDR) and add a local-AI triage layer that turns raw alerts into clear, actionable tickets — with no license costs and no data sent to the cloud."
date: 2026-12-16
category: "Cybersecurity"
tags: ["wazuh", "siem", "xdr", "ai", "detection", "nis2", "open-source"]
---
Any serious security program needs visibility: centralized logs, detection and alerting. The problem is that commercial SIEM solutions often cost as much as the rest of the security budget combined, and many mid-sized companies go without this layer exactly where they need it most. **Wazuh** solves the cost side — it's open-source, mature and used in production. And a **local-AI triage layer** solves the problem that remains: alert volume.

## What Wazuh is

Wazuh is an open-source security platform that combines SIEM and XDR. In short, it does what the expensive commercial solutions do, without the license:

- **An agent on every endpoint** (Windows, Linux, macOS) that collects logs, security events and system state.
- **Detection** through rules: failed logins, changes to critical files (FIM — file integrity monitoring), suspicious processes, malware detection.
- **Vulnerability management** — correlates installed software with CVE databases.
- **Configuration checks** (SCA) against CIS standards — directly useful for hardening.
- **A dashboard** for investigation and reporting.

For a mid-sized company, Wazuh covers a good part of the detection and logging requirements in [NIS2 Article 21](/en/blog/ghid-conformitate-nis2-firme/), at an infrastructure cost rather than a licensing one. It sits complementary to the network layer: on Fortinet infrastructure, [FortiAnalyzer](/en/blog/fortianalyzer-vs-syslog/) aggregates firewall logs, while Wazuh covers endpoints and servers.

## The real problem: too many alerts

Every SIEM, commercial or open-source, has the same weakness: it generates far more alerts than a human can read. A small team drowns in notifications, and the important alerts get lost among the trivial ones. This is "alert fatigue," and it's why many breaches are detected by the SIEM… but nobody looks at that alert in time.

This is where triage comes in. Classically, it requires an experienced analyst who reads each alert, assesses the context and decides what's urgent. For a mid-sized company, a dedicated 24/7 person is unrealistic.

## The local-AI triage layer

The approach we use: every relevant Wazuh alert is sent, through an integration, to a **language model (LLM) running locally**, on the client's infrastructure. The model receives the raw alert (often technical and hard to read) and turns it into a **clear ticket**: what happened, how serious it is, which device is involved and what should be done.

Two details matter enormously:

- **The AI runs locally, not in the cloud.** Security logs — which contain usernames, internal IP addresses, system details — **never leave the network**. Zero data sent to an external provider. For NIS2 and GDPR this is essential: the difference between a public AI API and a local model on the same task we cover in the context of the [NIS2 vs GDPR difference](/en/blog/nis2-vs-gdpr-diferente/).
- **The output is actionable, not raw.** Instead of a cryptic log line, the team gets a natural-language summary, with severity and a recommendation. The alert becomes a ticket you can read on your phone and decide in ten seconds whether it's urgent.

The full flow: **Wazuh detects → the integration sends the alert → the local LLM triages it and writes it in plain language → ticket + notification to the team.** Critical alerts reach a human instantly; trivial ones are summarized and grouped.

## Why it matters for NIS2

NIS2 requires not just detection but also **response within short deadlines** — an early warning within 24 hours of a significant incident. A SIEM that generates thousands of unread alerts won't help you meet that deadline. A SIEM whose output is already triaged and written in plain language will. See how detection connects to triage in a [complete NIS2 infrastructure](/en/blog/infrastructura-nis2-detectie-triaj-ai/).

## Conclusion

Wazuh gives a mid-sized company an enterprise-grade SIEM/XDR without the license cost. The local-AI triage layer solves the part that usually makes SIEMs useless in practice: alert volume. The result is a detection platform that doesn't just see, but tells you — in plain language — what to do, without sending a single log outside the network.

If you want a detection platform that is actually watched, not just installed, talk to us on the [cybersecurity page](/en/servicii/cybersecurity/).
