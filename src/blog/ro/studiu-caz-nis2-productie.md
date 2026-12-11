---
title: "Studiu de caz: conformare NIS2 pentru o companie de producție"
description: "Cum am dus o companie de producție medie de la un gap assessment în zona roșie la conformitate NIS2 demonstrabilă: controalele tehnice implementate pe Microsoft 365 și Fortinet, etapele și rezultatele."
date: 2026-12-11
category: "Studiu de caz"
tags: ["nis2", "studiu-de-caz", "microsoft-365", "fortinet", "backup", "conformitate"]
---
*Studiu de caz anonimizat, bazat pe un proiect real de conformare NIS2. Datele de identificare ale clientului au fost omise; detaliile tehnice reflectă implementarea efectivă.*

## Contextul

Clientul este o **companie de producție din România**, cu aproximativ 120 de angajați și două sedii, încadrabilă ca **entitate importantă** conform NIS2 (sector din Anexa II, peste pragul de mărime). Declanșatorul nu a fost autoritatea de reglementare, ci un **chestionar de securitate** primit de la un client mare din lanțul de aprovizionare, cu termen de două săptămâni și o listă de cerințe pe care firma nu le putea bifa.

Situația tehnică de pornire era tipică pentru o firmă care a crescut organic: Microsoft 365 folosit doar pentru e-mail și fișiere, fără configurări de securitate; rețea plată, fără segmentare; backup local neverificat; antivirus de bază; zero documentație de securitate.

## Punctul de plecare: gap assessment

Am început cu un inventar de active și un **gap assessment** față de cele zece categorii din Articolul 21. Principalele constatări:

- **Identitate:** MFA inactiv pe majoritatea conturilor; conturi de administrator folosite și pentru munca zilnică; niciun control de acces condiționat.
- **Endpoint:** stații neconforme, fără criptare de disc, fără reguli ASR, cu politici de firewall inconsistente.
- **Backup:** o singură copie locală, fără imutabilitate, fără backup pentru datele din Microsoft 365, restaurarea nefiind testată niciodată.
- **Rețea:** o singură zonă L2 — producție, birouri, servere și dispozitive IoT în același domeniu de broadcast, fără bariere împotriva mișcării laterale.
- **Detecție & răspuns:** loguri neagregate, fără alerting, fără plan de răspuns la incidente.
- **Guvernanță:** nicio politică scrisă, nicio înregistrare la DNSC, conducerea neimplicată formal.

Scorul de autoevaluare a plasat firma ferm în **zona roșie**.

## Ce am implementat

Am prioritizat după risc, nu după lista legală, și am aplicat controalele prin politici centralizate, nu configurări manuale per-stație.

### Identitate și acces (Entra ID)

- **MFA** impus pe toate conturile prin Conditional Access, cu metode rezistente la phishing pe conturile privilegiate.
- **Conditional Access**: acces condiționat de conformitatea dispozitivului și de locație; blocarea protocoalelor de autentificare vechi (legacy auth).
- **Conturi de administrator separate** de cele uzuale; **break-glass** cloud-only, excluse din politici și monitorizate.
- **PIM** pentru rolurile privilegiate — activare la cerere, cu justificare și durată limitată.

### Endpoint (Microsoft Intune)

Am aplicat un baseline de hardening prin politici Intune, printre care:

- **BitLocker** cu TPM pe toate stațiile și laptopurile, cu escrow al cheilor de recuperare.
- **Reguli ASR** în Microsoft Defender pentru blocarea vectorilor comuni de execuție (macro-uri Office, scripturi ofuscate, procese-copil suspecte).
- **Microsoft Defender** cu protecție în cloud, network protection și Tamper Protection.
- **Politici de firewall** și de configurare consecvente, plus o **Compliance Policy** care marchează dispozitivele neconforme — legată apoi de Conditional Access.

### Backup și continuitate

- **Backup pentru Microsoft 365** (Exchange, SharePoint, OneDrive, Teams) cu Veeam, acoperind golul lăsat de modelul de responsabilitate partajată.
- **Repository imutabil** / stocare WORM, astfel încât copia de siguranță să nu poată fi ștearsă sau criptată nici de un cont de administrator compromis.
- Aliniere la **regula 3-2-1** și **testarea restaurării**, documentată, cu RTO/RPO definite împreună cu clientul.

### Rețea (Fortinet)

- **Segmentare pe VLAN-uri** pe FortiGate: zone separate pentru birouri, producție/OT, servere, management și dispozitive IoT.
- **Politici de firewall per-zonă** cu principiul privilegiului minim între segmente, oprind mișcarea laterală.
- **Control al accesului la rețea prin 802.1X** cu autentificare RADIUS pe certificat (EAP-TLS), ca doar dispozitivele autorizate să se conecteze — nu oricine are parola de Wi-Fi.
- Acces securizat între sedii prin **VPN IPsec**.

### Detecție, răspuns și guvernanță

- **Centralizarea logurilor** pe FortiAnalyzer, cu vizibilitate asupra traficului și a evenimentelor de securitate.
- **Plan de răspuns la incidente** scris, cu roluri și fluxul de notificare DNSC (24h / 72h / 30 de zile).
- **Politici de securitate** aprobate de conducere, instruire anti-phishing și **înregistrarea la DNSC**.

## Rezultatele

- Scorul de autoevaluare NIS2 a trecut din **zona roșie în zona verde**, cu dovezi pentru fiecare categorie din Articolul 21.
- Firma a putut **completa și trece chestionarul de securitate** al clientului mare — transformând o potențială pierdere de contract într-un avantaj comercial.
- A dispărut riscul major de pierdere totală a datelor: backup imutabil, testat, inclusiv pentru Microsoft 365.
- Suprafața de atac s-a redus semnificativ: MFA peste tot, stații criptate și conforme, rețea segmentată, protocoale vechi blocate.
- Conducerea are acum **documentație de conformitate** pe care o poate prezenta la un control sau unui partener — nu promisiuni, ci dovezi.

## Lecția

Niciuna dintre măsuri nu a fost exotică. Dificultatea nu a fost conceptuală, ci de **execuție coordonată**: să duci în paralel, în câteva săptămâni și fără să întrerupi producția, o analiză de aplicabilitate, un gap assessment, implementarea tehnică pe Microsoft 365 și Fortinet și documentarea aferentă.

Dacă firma dumneavoastră a primit — sau se așteaptă să primească — un astfel de chestionar de securitate, cel mai bun prim pas este o evaluare onestă a stării actuale. Începeți cu [checker-ul NIS2 gratuit](/nis2/), citiți [ghidul complet de conformitate](/blog/ghid-conformitate-nis2-firme/) sau cereți un audit pe [pagina de cybersecurity](/servicii/cybersecurity/).
