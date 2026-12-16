---
title: "SPF, DKIM și DMARC: de ce ajung mailurile în spam și cum le configurați corect"
description: "Ghid practic pentru cele trei înregistrări care autentifică emailul domeniului dumneavoastră: ce face fiecare, cum le configurați pas cu pas și cum ajungeți la o politică DMARC care oprește spoofing-ul fără să pierdeți mailuri."
date: 2026-12-16
category: "Microsoft 365"
tags: ["email", "spf", "dkim", "dmarc", "anti-spoofing", "microsoft-365"]
---
Dacă mailurile companiei dumneavoastră ajung în Spam sau sunt respinse, sau dacă cineva poate trimite emailuri care par că vin de la domeniul dumneavoastră, cauza este aproape întotdeauna aceeași: **autentificarea emailului nu este configurată corect**. Trei înregistrări DNS rezolvă problema — SPF, DKIM și DMARC. Împreună, ele spun lumii „cine are voie să trimită email în numele domeniului meu” și ce să facă cu mesajele care nu trec verificarea.

Nu sunt doar o chestiune de livrabilitate. Sunt și o apărare directă împotriva [phishing-ului](/blog/cum-recunosti-email-phishing-7-semnale/) prin impersonarea domeniului — unul dintre cele mai folosite trucuri în fraudele de tip business email compromise.

## SPF — cine are voie să trimită

**SPF (Sender Policy Framework)** este o înregistrare TXT în DNS care listează serverele autorizate să trimită email pentru domeniul dumneavoastră. Când un server destinatar primește un mesaj, verifică dacă IP-ul expeditorului este în lista SPF.

Exemplu pentru un domeniu pe Microsoft 365:

```
v=spf1 include:spf.protection.outlook.com -all
```

- `include:` adaugă serverele unui furnizor (aici Microsoft 365). Dacă trimiteți și printr-un CRM, un serviciu de newsletter sau un ERP, fiecare trebuie inclus.
- `-all` (hard fail) spune „orice altceva, respinge”. Varianta `~all` (soft fail) e mai permisivă — recomandat `-all` după ce ați confirmat că toate sursele legitime sunt listate.

Atenție la o limită reală: SPF permite **maximum 10 lookup-uri DNS**. Prea multe `include` o depășesc și SPF-ul pică.

## DKIM — semnătura care dovedește autenticitatea

**DKIM (DomainKeys Identified Mail)** adaugă fiecărui mesaj o **semnătură criptografică**. Serverul care trimite semnează mesajul cu o cheie privată; destinatarul verifică semnătura folosind cheia publică publicată în DNS. Dacă mesajul a fost modificat în tranzit sau nu vine de la sursa reală, semnătura nu se potrivește.

În Microsoft 365, DKIM se activează din portalul Defender (Email & collaboration → Policies → DKIM), care vă dă două înregistrări CNAME de pus în DNS, apoi activați semnarea pentru domeniu. Spre deosebire de SPF, DKIM rezistă la redirecționări (forwarding), unde SPF adesea pică.

## DMARC — regula care leagă totul

**DMARC (Domain-based Message Authentication, Reporting and Conformance)** este piesa care transformă SPF și DKIM într-o politică reală. El spune destinatarului **ce să facă** atunci când un mesaj nu trece SPF sau DKIM, și cere **rapoarte** despre cine trimite în numele domeniului.

Exemplu de înregistrare TXT (`_dmarc.domeniu.ro`):

```
v=DMARC1; p=quarantine; rua=mailto:dmarc@domeniu.ro; adkim=s; aspf=s
```

- `p=` este politica: `none` (doar monitorizare), `quarantine` (pune în Spam) sau `reject` (respinge complet).
- `rua=` este adresa unde primiți rapoartele agregate — esențiale ca să vedeți cine trimite.

**Ordinea corectă de implementare**, ca să nu blocați mailuri legitime:

1. Porniți cu `p=none` — nu afectează livrarea, dar primiți rapoarte.
2. Analizați rapoartele câteva săptămâni și includeți în SPF/DKIM toate sursele legitime descoperite.
3. Treceți la `p=quarantine`, apoi, când sunteți siguri, la `p=reject`.

## De ce contează pentru securitate și NIS2

Fără DMARC pe `reject`, oricine poate trimite emailuri care par că vin de la directorul dumneavoastră — baza fraudelor de facturare și a phishing-ului țintit. Cu DMARC aplicat, aceste mesaje sunt respinse automat de serverele destinatarilor. Este un control de securitate de bază pe care îl configurăm standard la orice implementare [Microsoft 365](/servicii/microsoft-365/) și care intră direct în măsurile de igienă cibernetică din [Articolul 21 NIS2](/blog/ghid-conformitate-nis2-firme/).

## Concluzie

SPF spune cine poate trimite, DKIM dovedește că mesajul e autentic și neschimbat, iar DMARC leagă totul într-o politică aplicată și monitorizată. Configurate corect, cele trei vă scot mailurile din Spam și închid una dintre cele mai folosite uși de phishing. Configurate pe jumătate, vă dau o falsă senzație de siguranță.

Vă putem audita configurația de email și o putem duce la DMARC `reject` fără să pierdeți mailuri legitime — [cereți o evaluare](/servicii/microsoft-365/).
