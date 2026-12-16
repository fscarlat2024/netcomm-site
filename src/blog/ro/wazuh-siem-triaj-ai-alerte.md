---
title: "Wazuh + triaj AI: SIEM open-source care îți traduce alertele"
description: "Cum construiți o platformă de detecție cu Wazuh (SIEM/XDR open-source) și adăugați un strat de triaj cu AI local care transformă alertele brute în tichete clare, acționabile — fără costuri de licență și fără date trimise în cloud."
date: 2026-12-16
category: "Cybersecurity"
tags: ["wazuh", "siem", "xdr", "ai", "detectie", "nis2", "open-source"]
---
Orice program de securitate serios are nevoie de vizibilitate: loguri centralizate, detecție și alertare. Problema e că soluțiile comerciale de SIEM costă adesea cât tot restul bugetului de securitate la un loc, iar multe firme medii rămân fără acest strat exact unde au cel mai mult nevoie de el. **Wazuh** rezolvă partea de cost — e open-source, matur și folosit în producție. Iar un strat de **triaj cu AI local** rezolvă problema care rămâne: volumul de alerte.

## Ce este Wazuh

Wazuh este o platformă open-source de securitate care combină SIEM și XDR. Pe scurt, face ce fac soluțiile comerciale scumpe, fără licență:

- **Agent pe fiecare endpoint** (Windows, Linux, macOS) care colectează loguri, evenimente de securitate și starea sistemului.
- **Detecție** prin reguli: autentificări eșuate, modificări de fișiere critice (FIM — file integrity monitoring), procese suspecte, detecții de malware.
- **Management de vulnerabilități** — corelează software-ul instalat cu baze de date CVE.
- **Verificări de configurație** (SCA) față de standarde CIS — util direct pentru hardening.
- **Dashboard** pentru investigație și rapoarte.

Pentru o firmă medie, Wazuh acoperă o parte bună din cerințele de detecție și logare din [Articolul 21 NIS2](/blog/ghid-conformitate-nis2-firme/), la un cost de infrastructură, nu de licențiere. Se poziționează complementar cu stratul de rețea: pe infrastructură Fortinet, [FortiAnalyzer](/blog/fortianalyzer-vs-syslog/) agregă logurile de firewall, iar Wazuh acoperă endpointurile și serverele.

## Problema reală: prea multe alerte

Orice SIEM, comercial sau open-source, are aceeași slăbiciune: generează mult mai multe alerte decât poate citi un om. O echipă mică se îneacă în notificări, iar alertele importante se pierd printre cele banale. Asta se numește „alert fatigue”, și este motivul pentru care multe breșe sunt detectate de SIEM… dar nimeni nu se uită la alerta respectivă la timp.

Aici intervine triajul. În mod clasic, el cere un analist experimentat care citește fiecare alertă, evaluează contextul și decide ce e urgent. Pentru o firmă medie, un om dedicat non-stop e nerealist.

## Stratul de triaj cu AI local

Soluția pe care o folosim: fiecare alertă Wazuh relevantă este trimisă, printr-o integrare, către un **model de limbaj (LLM) care rulează local**, pe infrastructura clientului. Modelul primește alerta brută (adesea tehnică și greu de citit) și o transformă într-un **tichet clar**: ce s-a întâmplat, cât de grav e, ce dispozitiv e implicat și ce ar trebui făcut.

Două detalii contează enorm:

- **AI-ul rulează local, nu în cloud.** Logurile de securitate — care conțin nume de utilizatori, adrese IP interne, detalii de sistem — **nu părăsesc rețeaua**. Zero date trimise către un furnizor extern. Pentru NIS2 și GDPR, asta e esențial: diferența dintre un API de AI public și un model local pe aceeași temă o detaliem în contextul [diferenței NIS2 vs GDPR](/blog/nis2-vs-gdpr-diferente/).
- **Rezultatul e acționabil, nu brut.** În loc de un rând criptic de log, echipa primește un rezumat în limbaj natural, cu severitate și recomandare. Alerta devine un tichet pe care îl poți citi de pe telefon și decide în zece secunde dacă e urgent.

Fluxul complet: **Wazuh detectează → integrarea trimite alerta → LLM-ul local o triază și o scrie în limbaj clar → tichet + notificare către echipă.** Alertele critice ajung instant la om, cele banale sunt rezumate și grupate.

## De ce contează pentru NIS2

NIS2 cere nu doar detecție, ci și **răspuns în termene scurte** — o alertă timpurie în 24 de ore de la un incident semnificativ. Un SIEM care generează mii de alerte necitite nu te ajută să respecți acest termen. Un SIEM al cărui output e deja triat și scris în limbaj clar, da. Vedeți cum se leagă detecția de triaj într-o [infrastructură NIS2 completă](/blog/infrastructura-nis2-detectie-triaj-ai/).

## Concluzie

Wazuh dă unei firme medii un SIEM/XDR de nivel enterprise fără costul de licență. Stratul de triaj cu AI local rezolvă partea care, de obicei, face SIEM-urile inutile în practică: volumul de alerte. Rezultatul e o platformă de detecție care nu doar vede, ci îți și spune, în limbaj clar, ce să faci — fără să trimită un singur log în afara rețelei.

Dacă vreți o platformă de detecție care chiar e urmărită, nu doar instalată, discutați cu noi pe [pagina de cybersecurity](/servicii/cybersecurity/).
