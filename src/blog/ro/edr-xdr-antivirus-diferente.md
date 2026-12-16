---
title: "Antivirus, EDR și XDR: ce diferență fac în practică"
description: "Ce face fiecare, de ce antivirusul clasic nu mai e suficient și când aveți nevoie de EDR sau XDR. Explicat pe înțelesul deciziei de buget, cu legătura la detecție, triaj și NIS2."
date: 2026-12-16
category: "Cybersecurity"
tags: ["edr", "xdr", "antivirus", "defender", "detectie", "nis2"]
---
Sunt trei termeni pe care furnizorii îi folosesc des și adesea interschimbabil, deși acoperă lucruri diferite. Diferența contează — nu doar tehnic, ci și pentru buget: un EDR bine ales vă poate opri un ransomware pe care un antivirus l-ar rata, iar un XDR peste tot vă poate costa inutil dacă nu aveți cine să-l urmărească. Hai să le separăm clar.

## Antivirus (AV): recunoaște ce știe deja

Antivirusul clasic funcționează prin **semnături** — compară fișierele cu o bază de date de malware cunoscut. Modern (ca Microsoft Defender) adaugă și analiză comportamentală și cloud. E un strat necesar și gratuit pe Windows, dar are o limită fundamentală: **e bun la ce a mai văzut.** Un atac nou, un fișier ușor modificat, o tehnică „living-off-the-land” (care folosește unelte legitime din Windows) trec adesea neobservate.

AV răspunde la întrebarea „acest fișier e malware cunoscut?”. Nu răspunde la „ce se întâmplă acum pe acest sistem?”.

## EDR: vede comportamentul și poate răspunde

**EDR (Endpoint Detection and Response)** schimbă logica. În loc să se uite doar la fișiere, înregistrează continuu **comportamentul** endpointului — ce procese pornesc, ce conexiuni de rețea se fac, ce modificări apar în registry, ce relații „părinte-copil” există între procese. Apoi detectează tipare de atac, nu doar fișiere.

Două capacități îl diferențiază de AV:

- **Detecție comportamentală** — prinde atacul după ce *face*, nu după cum *arată*. Un document Office care pornește PowerShell care descarcă ceva e suspect indiferent de semnătură.
- **Răspuns** — poate **izola automat** stația de rețea, opri un proces, pune în carantină. De aici „Response” din nume.

În plus, EDR păstrează telemetria pentru **investigație retroactivă**: când a intrat atacatorul, ce a atins, cum s-a mișcat lateral. Esențial pentru răspunsul la incidente cerut de NIS2.

## XDR: corelează mai multe surse

**XDR (Extended Detection and Response)** extinde EDR-ul dincolo de endpoint. Corelează semnale din mai multe surse — endpointuri, email, identitate (Entra ID), aplicații cloud, rețea — într-o imagine unică. Avantajul: un atac modern trece prin mai multe etape (phishing pe email → credențiale furate → login suspect → mișcare pe endpoint), iar XDR le leagă într-un singur incident, în loc de cinci alerte separate.

Pe Microsoft, asta e Microsoft Defender XDR (Defender for Endpoint + for Office 365 + for Identity + for Cloud Apps). Puternic, dar presupune licențe superioare (adesea E5) și, critic, **pe cineva care urmărește consola** — altfel e doar cost.

## Ce alegeți, în practică

- **Firmă mică, buget limitat:** Defender AV + baseline de hardening prin [Intune](/blog/intune-hardening-windows/) + reguli [ASR](/blog/reguli-asr-microsoft-defender/). Acoperă surprinzător de mult, gratuit.
- **Firmă medie, date sensibile, NIS2:** AV + **EDR** administrat. Saltul de la AV la EDR e cea mai mare îmbunătățire de securitate raportat la cost.
- **Organizație matură, echipă de securitate:** **XDR** cu corelație între email, identitate și endpoint, sau un [SIEM cu triaj](/blog/wazuh-siem-triaj-ai-alerte/) peste sursele existente.

Punctul cheie: **o unealtă pe care nu o urmărește nimeni nu detectează nimic.** Un EDR administrat (cu cineva care răspunde la alerte) bate un XDR scump lăsat pe pilot automat.

## Legătura cu NIS2

Articolul 21 cere detecție și răspuns la incidente — exact „DR”-ul din EDR/XDR. Antivirusul singur rareori e suficient pentru o entitate NIS2. Cum se leagă detecția de endpoint cu [SIEM](/blog/ce-este-fortisiem/), [honeypot](/blog/honeypot-detectie-timpurie-retea/) și triaj, detaliem în [ghidul de conformitate NIS2](/blog/ghid-conformitate-nis2-firme/).

## Concluzie

Antivirusul vă spune dacă un fișier e malware cunoscut. EDR vă spune ce se întâmplă pe sistem și poate opri atacul. XDR leagă punctele între endpoint, email și identitate. Alegerea corectă depinde de date, buget și — cel mai des ignorat — de cine urmărește alertele.

Vă putem evalua stadiul actual și recomanda stratul potrivit, cu monitorizare reală — [pagina de cybersecurity](/servicii/cybersecurity/).
