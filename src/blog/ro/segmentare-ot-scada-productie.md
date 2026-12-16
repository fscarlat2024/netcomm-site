---
title: "Segmentarea rețelei OT/SCADA: cum izolați producția de IT"
description: "De ce rețeaua de producție (OT/SCADA) trebuie separată strict de rețeaua de birou, cum arată modelul Purdue, zona demilitarizată industrială și regulile de firewall pe Fortinet — esențial pentru entitățile NIS2 din industrie și energie."
date: 2026-12-16
category: "Rețea & Fortinet"
tags: ["ot", "scada", "segmentare", "fortigate", "purdue", "nis2"]
---
Într-o fabrică, o stație de epurare sau un centru de dispecerat energetic, convietuiesc două lumi foarte diferite: rețeaua **IT** (birouri, email, ERP) și rețeaua **OT — Operational Technology** (PLC-uri, SCADA, senzori, echipamente de proces). Problema e că, istoric, aceste două lumi au fost adesea conectate direct — iar asta transformă un email de phishing deschis în contabilitate într-o potențială oprire a liniei de producție.

Segmentarea OT/SCADA rezolvă exact acest risc: separă strict producția de IT, astfel încât un incident într-o zonă să nu se propage în cealaltă.

## De ce OT e diferit de IT

Nu puteți trata rețeaua de proces ca pe una de birou:

- **Echipamentele OT sunt vechi și fragile.** PLC-uri și sisteme SCADA rulează adesea software care nu a fost actualizat de ani și nu poate fi patchuit fără oprirea producției. Un simplu scan de rețea le poate bloca.
- **Prioritatea este disponibilitatea, nu confidențialitatea.** În IT, dacă ceva pare nesigur, îl oprești. În OT, oprirea neplanificată poate însemna pierderi mari sau risc fizic.
- **Protocoalele sunt speciale** (Modbus, IEC 104, Profinet) și, de regulă, fără autentificare sau criptare — construite pentru rețele „de încredere”, nu pentru internet.

De aceea apărarea nu stă în patchuirea fiecărui PLC, ci în **izolare**: dacă nu poți întări echipamentul, controlezi strict ce ajunge la el.

## Modelul Purdue, pe scurt

Standardul de referință pentru segmentarea OT este **modelul Purdue**, care împarte rețeaua pe niveluri:

- **Nivel 0–2** — procesul fizic, senzorii, PLC-urile, SCADA/HMI. Inima OT.
- **Nivel 3** — managementul operațiunilor (istorian, servere de proces).
- **Nivel 3.5 — zona demilitarizată industrială (IDMZ)** — tampon obligatoriu între OT și IT.
- **Nivel 4–5** — IT-ul clasic (ERP, birouri, internet).

Regula de aur: **nu există trafic direct între OT (nivel 0–3) și IT (nivel 4–5).** Tot ce trebuie să treacă, trece prin IDMZ, controlat de firewall.

## Implementarea pe Fortinet

În practică, segmentarea se face cu VLAN-uri și politici de firewall stricte — același principiu ca în [segmentarea pe VLAN-uri](/blog/segmentare-fortigate-vlan-politici/), dus la extrem pentru OT:

- **Zonă OT separată**, pe VLAN-uri proprii, cu firewall între ea și restul (nu un simplu switch — vedeți [de ce firewall-ul segmentat bate un router](/blog/firewall-fortinet-segmentat-vs-router/)).
- **IDMZ** unde stau serverele care trebuie să comunice cu ambele lumi (de exemplu un istorian replicat), astfel încât IT-ul să nu atingă niciodată direct SCADA.
- **Politici deny-by-default**: se permite doar traficul strict necesar, pe porturile și protocoalele exacte, între adrese exacte. Restul, blocat.
- **Inspecție a protocoalelor industriale** (OT/ICS) pe FortiGate, care înțelege Modbus/IEC 104 și poate bloca comenzi nepermise, nu doar porturi.
- **Monitorizare pasivă** în OT — fără scanări active care pot bloca echipamente. Un [honeypot](/blog/honeypot-detectie-timpurie-retea/) în zona OT prinde excelent mișcarea laterală, pentru că nimic legitim nu ar trebui să-l atingă.

## Legătura cu NIS2

Energia, apa, producția și infrastructura critică sunt sectoare acoperite de NIS2 ca entități esențiale sau importante. Pentru ele, segmentarea OT/IT nu e opțională — e una dintre măsurile centrale de management al riscului din Articolul 21. Un incident care trece din IT în OT poate însemna întreruperea unui serviciu esențial, exact ce vrea directiva să prevină. Contextul complet, în [ghidul de conformitate NIS2](/blog/ghid-conformitate-nis2-firme/).

## Concluzie

Segmentarea OT/SCADA este diferența dintre „un angajat a deschis un atașament infectat” și „linia de producție s-a oprit”. Pentru că echipamentele de proces nu pot fi, de regulă, întărite direct, apărarea se mută la nivel de arhitectură: zone separate, o IDMZ ca tampon, firewall cu inspecție industrială și deny-by-default. Nu e un proiect de configurat o dată, ci o graniță de menținut.

Proiectăm și securizăm rețele OT/SCADA pe Fortinet, cu segmentare conformă NIS2 — [cereți o evaluare](/servicii/cybersecurity/).
