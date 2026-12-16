---
title: "Veeam Hardened Repository: a backup ransomware can't delete"
description: "How to build an immutable backup repository on Linux with Veeam — immutability through XFS and kernel flags, isolation, the 3-2-1-1-0 rule, and why a backup reachable from the domain won't save you from ransomware. Aligned with NIS2."
date: 2026-12-16
category: "Backup & Continuitate"
tags: ["veeam", "backup", "immutability", "ransomware", "linux", "nis2"]
---
The first target of modern ransomware is not your production data — it's the **backups**. Attackers know that if they can encrypt or delete your backups, you have no alternative to paying the ransom. That's why a backup that merely *exists* is not enough; it must be **immutable** — impossible to modify or delete, not even by an administrator with full rights, for the duration of its retention.

On Veeam, the tool for this is the **Hardened Repository** on Linux. Here's how it works and why it matters.

## Why a "normal" backup won't save you

Most companies have backups. The problem is *where* and *how*:

- A backup on an SMB share in the same domain is reachable with the very credentials the attacker just stole. It gets encrypted along with everything else.
- A backup on a NAS whose management interface is on the network can be deleted by anyone who reaches the console.
- Even a backup on a Windows Veeam server in the domain is vulnerable if the attacker gains domain admin rights.

The conclusion, which we cover separately in [why you need immutable backup](/en/blog/backup-imutabil-ransomware/): the backup must be **out of reach** of a compromised account.

## How the Hardened Repository works

The Veeam Hardened Repository is a **Linux** server (not Windows, not domain-joined) where immutability is enforced at the file-system level:

- **XFS file system with reflink**, which allows efficient storage (block cloning) of restore points.
- **A kernel-level immutability flag** on the backup files, for a defined period (for example 14 or 30 days). During that time, the files **cannot be modified or deleted by anyone** — not by root, not by Veeam, not by an attacker.
- **Access only via SSH with a dedicated account using temporary elevated privileges** (single-use credentials). Veeam authenticates once at setup; after that it no longer keeps the password.
- **No domain membership.** Compromising Active Directory gives no access to the repository.

The result: even if the attacker gains full control of the Windows network, the backups within the immutability window stay intact and restorable.

## The 3-2-1-1-0 rule

The Hardened Repository is one piece of a strategy, not the whole strategy. The modern backup rule is **3-2-1-1-0**:

- **3** copies of the data,
- on **2** different media types,
- with **1** copy offsite,
- of which **1** is immutable or offline (air-gapped),
- and **0** errors on restore verification.

The Hardened Repository covers the "1 immutable." For offsite, you add a copy to a second Hardened Repository at another location or to immutable object storage (S3 Object Lock). How it all ties together, in [how and where to back up with Veeam](/en/blog/cum-si-unde-faci-backup-veeam/).

## "0" — testing the restore

The most ignored number in the rule. An untested backup is an assumption, not a guarantee. Veeam can run **SureBackup** — it automatically boots the machines from backup in an isolated environment and confirms they actually boot and respond. Without this step, you discover the backup is corrupt on exactly the day you need it.

## The link to NIS2

Article 21 requires business continuity and backup management. An immutable, offsite, tested backup is exactly the resilience proof compliance asks for — and the difference between a ransomware incident that means "we restore in a day" and one that means "we lost everything." See the full context in the [NIS2 compliance guide](/en/blog/ghid-conformitate-nis2-firme/).

## Conclusion

A Hardened Repository on Linux turns the backup from a target into a real safety net: immutable at the kernel level, isolated from the domain, out of reach of a compromised account. Combined with the 3-2-1-1-0 rule and restore testing, it's the best defense against the only ransomware consequence that truly matters — the permanent loss of data.

We can design and implement an end-to-end immutable backup strategy, with automatic testing — [backup and continuity page](/en/servicii/backup/).
