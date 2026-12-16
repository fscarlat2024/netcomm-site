---
title: "Honeypot: cum prindeți atacatorul înainte să facă pagube"
description: "Ce este un honeypot, de ce o capcană în rețea vă dă cea mai rapidă detecție posibilă și cum o folosiți practic: tipuri, plasare pe VLAN, canary tokens și integrarea cu SIEM — aliniat la NIS2."
date: 2026-12-16
category: "Cybersecurity"
tags: ["honeypot", "detectie", "deception", "nis2", "siem", "blue-team"]
---
Cel mai periculos interval dintr-un atac nu este momentul breșei, ci **timpul în care atacatorul stă nedetectat în rețea** (dwell time). În medie, acesta se măsoară în zile sau săptămâni — timp suficient pentru recunoaștere, escaladare de privilegii și exfiltrare. Un honeypot atacă exact această problemă: vă dă o alarmă aproape instantanee în momentul în care cineva începe să exploreze rețeaua.

Spre deosebire de majoritatea controalelor de securitate, un honeypot nu încearcă să blocheze nimic. Rolul lui este să fie o **capcană** — un sistem fals, atrăgător, pe care niciun utilizator legitim nu are motiv să-l atingă. Orice interacțiune cu el este, prin definiție, suspectă.

## De ce funcționează: semnal fără zgomot

Problema clasică a detecției este zgomotul. Un SIEM bine configurat generează mii de evenimente pe zi, iar separarea celor relevante cere timp și expertiză — de aceea [triajul alertelor](/blog/infrastructura-nis2-detectie-triaj-ai/) este o temă în sine.

Honeypot-ul inversează logica. Pentru că nimeni nu ar trebui să se conecteze vreodată la el, **o singură conexiune este deja un indicator de compromitere**. Nu aveți nevoie de corelare complexă sau de modele statistice: dacă honeypot-ul a fost atins, cineva se mișcă prin rețea unde n-ar trebui. Rata de fals pozitiv tinde spre zero.

## Tipuri de honeypot

- **Low-interaction** — emulează doar serviciile și porturile (un fals SSH, RDP, SMB sau server web), suficient cât să înregistreze tentativa. Simplu de rulat, risc minim, ideal pentru detecție.
- **High-interaction** — un sistem real, izolat, pe care atacatorul chiar poate „lucra”. Oferă informații bogate despre tehnici, dar cere izolare strictă și monitorizare atentă, altfel devine el însuși un risc.
- **Canary tokens** — nu un server, ci o momeală: un document Word, un fișier `passwords.xlsx`, o cheie AWS falsă sau un link care, la deschidere, trimite o alertă. Se pun în locuri „tentante” (un share de fișiere, desktopul unui admin) și prind exact atacatorul care caută date.

Pentru majoritatea firmelor, combinația cea mai eficientă este **low-interaction pe rețea + câteva canary tokens pe share-uri și pe stațiile privilegiate**.

## Unde îl plasați

Valoarea unui honeypot vine din plasare. Câteva principii:

- **În segmentele interne**, nu la margine. Un honeypot expus pe internet prinde doar scanările automate de fond (zgomot). Unul plasat în VLAN-ul de birouri sau lângă servere prinde **mișcarea laterală** — faza în care un atacator deja intrat caută ținte. Aici se leagă direct de [segmentarea pe VLAN-uri](/blog/segmentare-fortigate-vlan-politici/): fără segmentare, nu există „mișcare laterală” de detectat.
- **Cu nume atrăgătoare.** `backup-sql-01`, `fileserver-finance`, `admin-pc` — nume care atrag atenția unui atacator care face recunoaștere.
- **Pe mai multe zone.** Un honeypot în fiecare segment critic (producție/OT, servere, management) vă spune nu doar *dacă*, ci și *unde* se mișcă atacatorul.

## Integrarea cu alertarea și răspunsul

Un honeypot fără alertă nu folosește la nimic. Fiecare atingere trebuie să genereze imediat o notificare către echipa de securitate și o intrare în [SIEM](/blog/ce-este-fortisiem/), unde logurile sunt deja centralizate (pe infrastructură Fortinet, prin [FortiAnalyzer](/blog/fortianalyzer-vs-syslog/)). Ideal, alerta declanșează și o acțiune: izolarea automată a sursei, un tichet, o escaladare.

Pentru că semnalul e atât de curat, honeypot-ul este și un excelent **declanșator pentru planul de răspuns la incidente** — exact tipul de detecție de care aveți nevoie ca să respectați termenul de notificare de 24 de ore din NIS2.

## Relevanța NIS2

Articolul 21 din NIS2 cere gestionarea incidentelor — detecție, răspuns, documentare. Un honeypot nu înlocuiește EDR-ul, firewall-ul sau SIEM-ul, dar adaugă un strat de detecție cu **cel mai bun raport semnal/zgomot** din tot arsenalul defensiv. Detaliem cum se leagă toate piesele în [ghidul complet de conformitate NIS2](/blog/ghid-conformitate-nis2-firme/).

## Concluzie

Un honeypot este una dintre cele mai ieftine și mai elegante forme de detecție: o capcană tăcută care nu produce fals pozitive și care vă anunță exact atunci când cineva se mișcă unde n-ar trebui. Nu e un înlocuitor pentru restul măsurilor, ci multiplicatorul lor — stratul care transformă „am fost atacați acum trei săptămâni” în „am prins atacatorul în prima oră”.

Dacă vreți să vedeți cum arată o infrastructură de detecție completă, de la firewall la honeypot și triaj, aveți [pagina de cybersecurity](/servicii/cybersecurity/) sau ne puteți cere o evaluare.
