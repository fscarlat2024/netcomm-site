---
title: "SPF, DKIM and DMARC: why your email lands in spam and how to set it up right"
description: "A practical guide to the three records that authenticate your domain's email: what each one does, how to configure them step by step, and how to reach a DMARC policy that stops spoofing without losing legitimate mail."
date: 2026-12-16
category: "Microsoft 365"
tags: ["email", "spf", "dkim", "dmarc", "anti-spoofing", "microsoft-365"]
---
If your company's email lands in Spam or gets rejected, or if someone can send emails that appear to come from your domain, the cause is almost always the same: **email authentication is not set up correctly**. Three DNS records fix it — SPF, DKIM and DMARC. Together they tell the world "who is allowed to send email on behalf of my domain" and what to do with messages that fail the check.

They are not just a deliverability matter. They are also a direct defense against [phishing](/en/blog/cum-recunosti-email-phishing-7-semnale/) through domain impersonation — one of the most-used tricks in business email compromise fraud.

## SPF — who is allowed to send

**SPF (Sender Policy Framework)** is a TXT record in DNS that lists the servers authorized to send email for your domain. When a receiving server gets a message, it checks whether the sender's IP is in the SPF list.

Example for a domain on Microsoft 365:

```
v=spf1 include:spf.protection.outlook.com -all
```

- `include:` adds a provider's servers (here Microsoft 365). If you also send through a CRM, a newsletter service or an ERP, each must be included.
- `-all` (hard fail) says "anything else, reject." The `~all` (soft fail) variant is more permissive — `-all` is recommended once you've confirmed all legitimate sources are listed.

Beware of a real limit: SPF allows a **maximum of 10 DNS lookups**. Too many `include`s exceed it and SPF fails.

## DKIM — the signature that proves authenticity

**DKIM (DomainKeys Identified Mail)** adds a **cryptographic signature** to each message. The sending server signs the message with a private key; the recipient verifies the signature using the public key published in DNS. If the message was altered in transit or doesn't come from the real source, the signature won't match.

In Microsoft 365, DKIM is enabled from the Defender portal (Email & collaboration → Policies → DKIM), which gives you two CNAME records to add to DNS, after which you enable signing for the domain. Unlike SPF, DKIM survives forwarding, where SPF often breaks.

## DMARC — the rule that ties it all together

**DMARC (Domain-based Message Authentication, Reporting and Conformance)** is the piece that turns SPF and DKIM into a real policy. It tells the recipient **what to do** when a message fails SPF or DKIM, and requests **reports** about who is sending on behalf of your domain.

Example TXT record (`_dmarc.yourdomain.com`):

```
v=DMARC1; p=quarantine; rua=mailto:dmarc@yourdomain.com; adkim=s; aspf=s
```

- `p=` is the policy: `none` (monitor only), `quarantine` (send to Spam) or `reject` (reject outright).
- `rua=` is the address where you receive aggregate reports — essential for seeing who is sending.

**The correct implementation order**, so you don't block legitimate mail:

1. Start with `p=none` — it doesn't affect delivery, but you receive reports.
2. Analyze the reports for a few weeks and add every legitimate source you discover to SPF/DKIM.
3. Move to `p=quarantine`, then, once you're sure, to `p=reject`.

## Why it matters for security and NIS2

Without DMARC on `reject`, anyone can send emails that appear to come from your CEO — the basis of invoice fraud and targeted phishing. With DMARC enforced, those messages are automatically rejected by recipients' servers. It's a basic security control that we set up as standard in every [Microsoft 365](/en/servicii/microsoft-365/) deployment, and it falls directly under the cyber-hygiene measures of [NIS2 Article 21](/en/blog/ghid-conformitate-nis2-firme/).

## Conclusion

SPF says who can send, DKIM proves the message is authentic and unchanged, and DMARC ties it all into an enforced, monitored policy. Set up correctly, the three get your mail out of Spam and close one of the most-used phishing doors. Set up halfway, they give you a false sense of security.

We can audit your email configuration and take it to DMARC `reject` without losing legitimate mail — [request an assessment](/en/servicii/microsoft-365/).
