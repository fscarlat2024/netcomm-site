---
title: "Conformitate NIS2: ghidul complet pentru firme din România"
description: "Ghid tehnic pas cu pas pentru conformarea NIS2: cele 10 măsuri din Articolul 21 mapate pe controale concrete (MFA, Conditional Access, Intune, backup imutabil, segmentare Fortinet, SIEM), obligațiile de raportare și planul de implementare."
date: 2026-12-11
category: "Conformitate NIS2"
tags: ["nis2", "conformitate", "dnsc", "articolul-21", "implementare", "ghid"]
---
Directiva NIS2 a mutat securitatea cibernetică din zona recomandărilor în zona obligațiilor legale, cu răspundere pentru conducere și sancțiuni proporționale cu cifra de afaceri. Pentru multe firme din România, întrebarea nu mai este *dacă* intră sub incidența directivei, ci *cum* ajung de la un text legislativ la un set de controale implementate și documentate.

Acest articol este ghidul tehnic de referință pe care îl folosim în proiectele noastre de conformare. Parcurge aplicabilitatea, cele zece categorii de măsuri din Articolul 21 — fiecare mapată pe controale concrete pe care le puteți implementa într-un mediu Microsoft 365 + Fortinet — obligațiile de raportare, răspunderea managementului și un plan de lucru etapizat. Pentru o prezentare pe scurt și un checker gratuit de autoevaluare, aveți [pagina noastră dedicată NIS2](/nis2/).

## 1. Cine intră sub incidența NIS2

Aplicabilitatea se stabilește prin două condiții cumulative: **sectorul** (anexele I și II ale directivei) și **mărimea** (entități medii și mari, adică de la 50 de angajați sau 10 milioane EUR cifră de afaceri/bilanț). Din combinația lor rezultă *entități esențiale* și *entități importante* — aceleași măsuri de securitate, regim de supraveghere diferit (proactiv vs. reactiv).

Pragul de mărime are excepții care prind și firme mici (furnizori de comunicații electronice, servicii de încredere, registre TLD, furnizori unici de servicii esențiale). Și chiar dacă nu intrați direct, obligația de securitate a lanțului de aprovizionare din Articolul 21 vă transferă cerințele prin clienții mari. Detaliem criteriile în articolele [„Sunt o companie medie — am nevoie de NIS2?”](/blog/companie-medie-am-nevoie-de-nis2/) și [„NIS2 pe înțelesul firmelor mici”](/blog/nis2-firme-mici-de-unde-incepi/).

În România, autoritatea competentă este **Directoratul Național de Securitate Cibernetică (DNSC)**, iar transpunerea s-a făcut prin **OUG nr. 155/2024**, care include și obligația de înregistrare a entităților vizate.

## 2. Cele 10 măsuri din Articolul 21 — mapate pe controale reale

Articolul 21 alineatul (2) enumeră zece categorii de măsuri tehnice, operaționale și organizatorice, proporționale cu riscul. Textul legal este deliberat tehnologic-neutru; mai jos îl traducem în controale concrete, așa cum le implementăm într-un mediu tipic de IMM din România.

### (a) Analiza riscurilor și politici de securitate a sistemelor informatice

Fundamentul întregului program. Concret:

- **Registru de riscuri** cu evaluare probabilitate × impact pentru fiecare activ critic, revizuit cel puțin anual și la schimbări majore.
- **Politică de securitate a informației** aprobată de conducere (nu doar de IT), cu obiective, roluri și responsabilități nominale.
- **Metodologie** aliniată la un cadru recunoscut (ISO/IEC 27001, NIST CSF sau controalele CIS), ca să nu reinventați clasificarea riscurilor.

### (b) Gestionarea incidentelor — detecție, răspuns, documentare

Fără vizibilitate nu există detecție. Stratul tehnic:

- **EDR/XDR** pe toate stațiile și serverele (Microsoft Defender for Endpoint sau echivalent), nu doar antivirus de semnături.
- **Centralizarea logurilor** într-un SIEM. Pe infrastructură Fortinet, [FortiAnalyzer agregă și corelează logurile de pe FortiGate](/blog/fortianalyzer-vs-syslog/), iar [FortiSIEM](/blog/ce-este-fortisiem/) adaugă corelare multi-sursă și alerting.
- **Plan de răspuns la incidente** scris: cine decide izolarea, cine comunică, cine păstrează dovezile. Testat prin cel puțin un exercițiu de simulare pe an.
- **Triaj** — manual sau asistat de automatizare — ca să nu vă înecați în alerte. Vedeți [cum arată un lanț complet de la firewall la triajul AI al incidentelor](/blog/infrastructura-nis2-detectie-triaj-ai/).

### (c) Continuitatea activității: backup, management de criză, recuperare

Aici se pierd cele mai multe firme la un atac de ransomware. Minimul tehnic:

- **Regula 3-2-1**: trei copii, pe două tipuri de suport, una în altă locație.
- **Backup imutabil** — o copie care nu poate fi ștearsă sau criptată nici de un administrator compromis. [De ce imutabilitatea este singura copie care supraviețuiește unui atac](/blog/backup-imutabil-ransomware/) o detaliem separat; practic, folosim repository-uri Veeam cu imutabilitate sau stocare WORM pe NAS.
- **Backup pentru Microsoft 365** — Microsoft replică, dar nu face backup în locul dumneavoastră. [Modelul de responsabilitate partajată](/blog/microsoft-365-backup-responsabilitate-partajata/) lasă în sarcina clientului recuperarea după ștergere sau ransomware.
- **Testarea restaurării**, documentată, cu RTO/RPO definite. Un backup netestat nu este un backup. Detaliile de implementare sunt pe [pagina Backup & continuitate](/servicii/backup/).

### (d) Securitatea lanțului de aprovizionare

- Chestionare de securitate pentru furnizorii cu acces la date sau rețea.
- Clauze contractuale: notificarea incidentelor în termene scurte, dreptul de audit, cerințe minime de securitate.
- Segmentarea accesului furnizorilor (VPN dedicat, VLAN izolat, conturi nominale cu MFA).

### (e) Securitate în achiziție, dezvoltare și întreținere + gestionarea vulnerabilităților

- **Patch management** cu ferestre și termene (ex. critice în 14 zile), urmărit centralizat prin Microsoft Intune / WSUS / soluții RMM.
- **Scanare de vulnerabilități** periodică, internă și externă, cu remediere prioritizată după CVSS și expunere reală.
- **Hardening** la standarde CIS/BSI pe stații și servere — baseline aplicat prin politici, nu manual.

### (f) Evaluarea eficacității măsurilor

- **Audituri interne** și teste de penetrare periodice.
- **Indicatori** măsurabili: acoperire MFA, procent stații conforme, vârstă patch-uri, timp mediu de restaurare.
- Un ciclu de îmbunătățire continuă (Plan-Do-Check-Act), nu o bifare unică.

### (g) Igienă cibernetică și formarea personalului

- Training anti-phishing periodic + **campanii simulate** de phishing. Factorul uman rămâne vectorul numărul unu; vedeți [cele 7 semnale de alarmă ale unui email de phishing](/blog/cum-recunosti-email-phishing-7-semnale/).
- Igienă de bază: parole robuste, blocarea ecranului, principiul privilegiului minim.

### (h) Politici de criptografie și criptare

- **Criptare la repaus**: BitLocker cu TPM pe stații și laptopuri, criptare pe servere și backup-uri.
- **Criptare în tranzit**: TLS 1.2+ impus, VPN IPsec pentru legăturile între sedii — vedeți [cum configurați un tunel IPsec site-to-site pe FortiGate](/blog/vpn-ipsec-site-to-site-fortigate/).
- Management al cheilor și al certificatelor.

### (i) Securitatea resurselor umane, controlul accesului și gestionarea activelor

- **Inventar de active** actualizat — nu protejați ce nu știți că aveți.
- **Control acces bazat pe roluri (RBAC)** și privilegiu minim; conturi de administrator separate de cele de zi cu zi.
- **Conditional Access** (Entra ID) care condiționează accesul de conformitatea dispozitivului, de locație și de nivelul de risc.
- **PIM** (Privileged Identity Management) pentru rolurile administrative — activare la cerere, cu justificare și durată limitată.

### (j) Autentificare multifactor și comunicații securizate

- **MFA rezistent la phishing** pe toate conturile, în special pe cele privilegiate și pe accesul extern. [MFA blochează majoritatea atacurilor bazate pe credențiale](/blog/ce-este-mfa-autentificare-multi-factor/) — este cel mai bun raport cost/beneficiu din tot programul.
- **Control al accesului la rețea (802.1X)** cu autentificare RADIUS pe certificat (EAP-TLS), nu doar parole de Wi-Fi partajate — fiecare dispozitiv se autentifică individual, cu un certificat care nu poate fi furat prin phishing. Vedeți [de ce merită autentificarea cu server RADIUS](/blog/autentificare-radius-beneficii/).
- Reguli ASR în Microsoft Defender care blochează vectorii comuni de execuție — vedeți [ce sunt regulile ASR și cum le activați](/blog/reguli-asr-microsoft-defender/).
- Segmentare de rețea cu politici per-zonă, nu o rețea plată. [Segmentarea pe FortiGate cu VLAN-uri și politici](/blog/segmentare-fortigate-vlan-politici/) oprește mișcarea laterală în caz de compromitere.

## 3. Obligațiile de raportare (Articolul 23)

Pentru un **incident semnificativ**, NIS2 impune un calendar strict de notificare către DNSC:

| Termen | Ce se transmite |
|---|---|
| **24 de ore** | Alertă timpurie — semnalarea incidentului |
| **72 de ore** | Notificare — evaluare inițială, severitate, impact, indicatori de compromitere |
| **1 lună** | Raport final — descriere detaliată, cauză-rădăcină, măsuri de remediere |

Pentru a putea respecta un termen de 24 de ore aveți nevoie de detecție funcțională *înainte* de incident: logare centralizată, alerting și un plan care spune clar cine notifică și cum. Fără acest strat, termenul este imposibil de respectat.

## 4. Răspunderea conducerii și sancțiunile

NIS2 trage o linie clară: **organele de conducere aprobă măsurile, supraveghează implementarea și urmează instruiri de specialitate**. Răspunderea nu mai poate fi delegată integral către IT. Sancțiunile pentru entitățile esențiale pot ajunge la **maximum 10 milioane EUR sau 2% din cifra de afaceri anuală globală** (7 milioane EUR sau 1,4% pentru entități importante) — pe lângă măsuri de supraveghere și, în unele cazuri, suspendarea temporară a certificărilor sau a funcțiilor de conducere.

## 5. Plan de implementare, în ordinea corectă

1. **Determinați aplicabilitatea în scris** — cod CAEN, sector din anexe, mărime. Documentați concluzia, oricare ar fi.
2. **Înregistrați-vă la DNSC**, dacă intrați sub incidență.
3. **Inventariați activele** — servere, stații, SaaS, conturi privilegiate, furnizori cu acces.
4. **Faceți un gap assessment** față de cele zece categorii din Articolul 21. Un [checker gratuit de autoevaluare](/nis2/) vă dă un scor orientativ în câteva minute.
5. **Prioritizați după risc**, nu după listă. MFA peste tot, backup imutabil testat, segmentare de rețea și plan de răspuns acoperă cea mai mare parte a expunerii reale cu efortul cel mai mic.
6. **Implementați tehnic** — baseline-uri prin politici (Intune, GPO, Fortinet), nu configurări manuale per-stație.
7. **Formalizați** — politici scrise, responsabili nominali, instruire, jurnale. Conformitatea se demonstrează cu documente.
8. **Măsurați și îmbunătățiți** — audit periodic, indicatori, ciclu PDCA.

## Concluzie

NIS2 nu cere tehnologie exotică, ci igienă cibernetică matură, aplicată consecvent și **demonstrabilă cu dovezi**. Diferența dintre o firmă conformă și una expusă nu stă într-un produs anume, ci în faptul că măsurile sunt implementate, testate și documentate — nu doar intenționate.

Dificultatea reală este de resurse: puține firme medii au intern timpul și specializarea pentru a parcurge, în paralel cu operațiunile zilnice, o analiză de aplicabilitate, un gap assessment, implementarea tehnică pe Microsoft 365 și Fortinet și documentarea aferentă. Aici intervine un partener care a trecut deja prin acest proces cu organizații similare. Dacă vreți să vedeți unde vă aflați astăzi, începeți cu [checker-ul NIS2 gratuit](/nis2/) sau cereți un audit pe [pagina de cybersecurity](/servicii/cybersecurity/).
