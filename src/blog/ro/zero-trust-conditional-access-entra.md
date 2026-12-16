---
title: "Zero Trust în practică: Conditional Access în Entra ID"
description: "Ce înseamnă Zero Trust concret, fără buzzwords, și cum îl implementați cu Conditional Access în Microsoft Entra ID: politicile esențiale, condițiile, break-glass și aplicarea graduală — aliniat la NIS2."
date: 2026-12-16
category: "Cybersecurity"
tags: ["zero-trust", "conditional-access", "entra-id", "identitate", "mfa", "nis2"]
---
„Zero Trust” a devenit un termen de marketing, dar ideea din spate este simplă și reală: **nu ai încredere implicită în nimic**, nici măcar în ceea ce e deja în interiorul rețelei. Fiecare cerere de acces este verificată — cine ești, de pe ce dispozitiv, de unde, în ce condiții — înainte să primească acces, și doar la strictul necesar. Modelul vechi, „perimetru de încredere” (odată intrat în rețea, ai acces la tot), a murit odată cu munca de la distanță și cloud-ul.

Pe Microsoft 365, motorul care aplică Zero Trust la nivel de identitate este **Conditional Access** din Entra ID. Mai jos, cum arată în practică.

## Principiul: identitatea e noul perimetru

Când datele sunt în cloud (Exchange, SharePoint, Teams) și utilizatorii se conectează de oriunde, firewall-ul de la margine nu mai e granița. **Identitatea devine perimetrul.** Conditional Access evaluează fiecare autentificare și aplică reguli de forma: *dacă* (utilizator / aplicație / dispozitiv / locație / risc), *atunci* (permite / cere MFA / cere dispozitiv conform / blochează).

## Politicile Conditional Access esențiale

Un set de bază, pe care îl implementăm la orice tenant:

- **MFA pentru toți utilizatorii.** Prima și cea mai importantă. Fără ea, o parolă furată e suficientă. Vedeți de ce și cum în [ce este MFA](/blog/ce-este-mfa-autentificare-multi-factor/).
- **MFA obligatoriu pentru administratori**, fără excepții — conturile privilegiate sunt ținta principală.
- **Blocarea autentificării vechi (legacy auth).** Protocoalele vechi (IMAP, POP3, Basic Auth) nu suportă MFA și sunt calea preferată a atacatorilor. Se blochează complet.
- **Cerere de dispozitiv conform.** Accesul la date doar de pe dispozitive administrate și conforme — exact legătura cu [hardening-ul prin Intune](/blog/intune-hardening-windows/). Un laptop personal sau compromis e blocat.
- **Restricții de locație.** Blocarea sau MFA suplimentar pentru conectări din afara țărilor în care operați.
- **Politici bazate pe risc** (cu Entra ID P2): dacă Microsoft detectează un login riscant (IP anonim, călătorie imposibilă), cere automat MFA sau schimbarea parolei.

## Break-glass: contul care nu trebuie să rămână pe dinafară

O capcană clasică: aplici o politică prea strictă și te blochezi singur afară din propriul tenant. De aceea, orice implementare corectă include **două conturi „break-glass”** — conturi de urgență, cloud-only, cu parole lungi păstrate în seif fizic, **excluse din politicile de Conditional Access**. Sunt plasa de siguranță dacă o politică se aplică greșit.

## Aplicarea graduală: Report-only întâi

Nu activați niciodată o politică nouă direct pe „enforce” pe toți utilizatorii. Ordinea corectă:

1. **Report-only** — politica rulează și înregistrează ce *ar fi* făcut, fără să blocheze nimic. Vedeți impactul real pe loguri.
2. **Pilot** — aplicare pe un grup mic de utilizatori de test.
3. **Producție** — extindere treptată, cu excluderile necesare documentate.

Așa prindeți cazurile legitime care ar fi fost blocate (o aplicație care folosește legacy auth, un serviciu automat) înainte să afecteze pe cineva.

## Legătura cu NIS2

Articolul 21 cere control al accesului și autentificare multi-factor. Conditional Access nu e doar MFA — e cadrul care leagă identitatea, dispozitivul și contextul într-o decizie de acces per cerere. Împreună cu [RADIUS pe certificat pentru rețea](/blog/autentificare-radius-beneficii/) și [hardening-ul endpointurilor](/blog/intune-hardening-windows/), formează stratul de acces dintr-o [arhitectură NIS2 completă](/blog/ghid-conformitate-nis2-firme/).

## Concluzie

Zero Trust nu e un produs pe care îl cumperi, ci un principiu pe care îl aplici: verifică mereu, acordă minimul necesar, nu presupune încredere pentru că cineva e „înăuntru”. Conditional Access îl transformă în reguli concrete pe Microsoft 365 — iar diferența dintre un tenant cu și fără aceste politici este, de obicei, diferența dintre o parolă furată care nu duce nicăieri și una care deschide toată firma.

Vă putem proiecta și aplica setul de politici Conditional Access, cu break-glass și rollout gradual — [pagina de cybersecurity](/servicii/cybersecurity/).
