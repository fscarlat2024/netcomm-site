---
title: "OT/SCADA network segmentation: isolating production from IT"
description: "Why the production network (OT/SCADA) must be strictly separated from the office network, what the Purdue model looks like, the industrial DMZ and firewall rules on Fortinet — essential for NIS2 entities in industry and energy."
date: 2026-12-16
category: "Rețea & Fortinet"
tags: ["ot", "scada", "segmentation", "fortigate", "purdue", "nis2"]
---
In a factory, a water treatment plant or an energy dispatch center, two very different worlds coexist: the **IT** network (offices, email, ERP) and the **OT — Operational Technology** network (PLCs, SCADA, sensors, process equipment). The problem is that, historically, these two worlds have often been directly connected — and that turns a phishing email opened in accounting into a potential shutdown of the production line.

OT/SCADA segmentation solves exactly this risk: it strictly separates production from IT, so that an incident in one zone cannot spread to the other.

## Why OT is different from IT

You cannot treat the process network like an office one:

- **OT equipment is old and fragile.** PLCs and SCADA systems often run software that hasn't been updated in years and can't be patched without stopping production. A simple network scan can crash them.
- **The priority is availability, not confidentiality.** In IT, if something looks unsafe, you shut it down. In OT, an unplanned shutdown can mean major losses or physical risk.
- **The protocols are special** (Modbus, IEC 104, Profinet) and, as a rule, without authentication or encryption — built for "trusted" networks, not for the internet.

That's why the defense is not in patching every PLC, but in **isolation**: if you can't harden the equipment, you strictly control what reaches it.

## The Purdue model, in brief

The reference standard for OT segmentation is the **Purdue model**, which divides the network into levels:

- **Level 0–2** — the physical process, sensors, PLCs, SCADA/HMI. The heart of OT.
- **Level 3** — operations management (historian, process servers).
- **Level 3.5 — the industrial DMZ (IDMZ)** — a mandatory buffer between OT and IT.
- **Level 4–5** — classic IT (ERP, offices, internet).

The golden rule: **there is no direct traffic between OT (level 0–3) and IT (level 4–5).** Anything that must pass, passes through the IDMZ, controlled by the firewall.

## Implementation on Fortinet

In practice, segmentation is done with VLANs and strict firewall policies — the same principle as in [VLAN segmentation](/en/blog/segmentare-fortigate-vlan-politici/), taken to the extreme for OT:

- **A separate OT zone**, on its own VLANs, with a firewall between it and the rest (not a simple switch — see [why a segmented firewall beats a router](/en/blog/firewall-fortinet-segmentat-vs-router/)).
- **An IDMZ** where the servers that must communicate with both worlds live (for example a replicated historian), so that IT never touches SCADA directly.
- **Deny-by-default policies**: only strictly necessary traffic is allowed, on exact ports and protocols, between exact addresses. Everything else, blocked.
- **Industrial protocol inspection** (OT/ICS) on FortiGate, which understands Modbus/IEC 104 and can block disallowed commands, not just ports.
- **Passive monitoring** in OT — no active scans that can crash equipment. A [honeypot](/en/blog/honeypot-detectie-timpurie-retea/) in the OT zone catches lateral movement excellently, because nothing legitimate should ever touch it.

## The link to NIS2

Energy, water, manufacturing and critical infrastructure are sectors covered by NIS2 as essential or important entities. For them, OT/IT segmentation is not optional — it's one of the central risk management measures in Article 21. An incident that crosses from IT into OT can mean the disruption of an essential service, exactly what the directive aims to prevent. The full context, in the [NIS2 compliance guide](/en/blog/ghid-conformitate-nis2-firme/).

## Conclusion

OT/SCADA segmentation is the difference between "an employee opened an infected attachment" and "the production line stopped." Because process equipment usually can't be hardened directly, the defense moves to the architecture level: separate zones, an IDMZ as a buffer, a firewall with industrial inspection and deny-by-default. It's not a project to configure once, but a boundary to maintain.

We design and secure OT/SCADA networks on Fortinet, with NIS2-compliant segmentation — [request an assessment](/en/servicii/cybersecurity/).
