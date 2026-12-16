---
title: "Veeam Hardened Repository: backup pe care ransomware-ul nu-l poate șterge"
description: "Cum construiți un repository de backup imutabil pe Linux cu Veeam — immutability prin XFS și flag-uri de kernel, izolare, regula 3-2-1-1-0 și de ce un backup accesibil din domeniu nu vă salvează de ransomware. Aliniat la NIS2."
date: 2026-12-16
category: "Backup & Continuitate"
tags: ["veeam", "backup", "imutabilitate", "ransomware", "linux", "nis2"]
---
Prima țintă a unui ransomware modern nu sunt datele de producție — sunt **backup-urile**. Atacatorii știu că, dacă vă pot cripta sau șterge copiile de rezervă, nu mai aveți alternativă la plata răscumpărării. De aceea, un backup care *există* nu e suficient; el trebuie să fie **imutabil** — imposibil de modificat sau șters, nici măcar de un administrator cu drepturi depline, pe durata retenției.

Pe Veeam, instrumentul pentru asta este **Hardened Repository** pe Linux. Mai jos, cum funcționează și de ce contează.

## De ce un backup „normal” nu vă salvează

Majoritatea firmelor au backup. Problema e *unde* și *cum*:

- Un backup pe un share SMB din același domeniu e accesibil cu aceleași credențiale pe care atacatorul tocmai le-a furat. Îl criptează odată cu restul.
- Un backup pe un NAS cu interfața de management în rețea poate fi șters de oricine ajunge la consolă.
- Chiar și un backup pe un server Veeam Windows din domeniu e vulnerabil dacă atacatorul obține drepturi de domain admin.

Concluzia pe care o detaliem separat în [de ce aveți nevoie de backup imutabil](/blog/backup-imutabil-ransomware/): backup-ul trebuie să fie **în afara razei de acțiune** a unui cont compromis.

## Cum funcționează Hardened Repository

Veeam Hardened Repository este un server **Linux** (nu Windows, nu în domeniu) pe care imutabilitatea e aplicată la nivel de sistem de fișiere:

- **Sistem de fișiere XFS cu reflink**, care permite stocare eficientă (block cloning) a punctelor de restaurare.
- **Flag de imutabilitate la nivel de kernel** pe fișierele de backup, pentru o perioadă definită (de exemplu 14 sau 30 de zile). Pe durata asta, fișierele **nu pot fi modificate sau șterse de nimeni** — nici de root, nici de Veeam, nici de un atacator.
- **Acces doar prin SSH cu cont dedicat, cu privilegii ridicate temporare** (single-use credentials). Veeam se autentifică o singură dată la configurare; după aceea nu mai păstrează parola.
- **Fără apartenență la domeniu.** Compromiterea Active Directory nu dă acces la repository.

Rezultatul: chiar dacă atacatorul obține control total asupra rețelei Windows, backup-urile din fereastra de imutabilitate rămân intacte și restaurabile.

## Regula 3-2-1-1-0

Hardened Repository este o piesă dintr-o strategie, nu toată strategia. Regula modernă de backup este **3-2-1-1-0**:

- **3** copii ale datelor,
- pe **2** tipuri diferite de suport,
- cu **1** copie în afara locației (offsite),
- din care **1** imutabilă sau offline (air-gapped),
- și **0** erori la verificarea restaurării.

Hardened Repository acoperă „1 imutabilă”. Pentru offsite, se adaugă o copie într-un al doilea Hardened Repository la altă locație sau în object storage imutabil (S3 Object Lock). Cum se leagă toate, în [cum și unde faceți backup cu Veeam](/blog/cum-si-unde-faci-backup-veeam/).

## „0” — testarea restaurării

Cel mai ignorat număr din regulă. Un backup netestat este o presupunere, nu o garanție. Veeam poate rula **SureBackup** — pornește automat mașinile din backup într-un mediu izolat și confirmă că chiar bootează și răspund. Fără acest pas, descoperiți că backup-ul e corupt exact în ziua în care aveți nevoie de el.

## Legătura cu NIS2

Articolul 21 cere continuitatea activității și managementul copiilor de rezervă. Un backup imutabil, offsite și testat este exact dovada de reziliență pe care o cere conformitatea — și diferența dintre un incident de ransomware care înseamnă „restaurăm într-o zi” și unul care înseamnă „am pierdut tot”. Vedeți contextul complet în [ghidul de conformitate NIS2](/blog/ghid-conformitate-nis2-firme/).

## Concluzie

Un Hardened Repository pe Linux transformă backup-ul dintr-o țintă într-o plasă de siguranță reală: imutabil la nivel de kernel, izolat de domeniu, în afara razei unui cont compromis. Combinat cu regula 3-2-1-1-0 și testarea restaurării, e cea mai bună apărare împotriva singurei consecințe care contează cu adevărat la un ransomware — pierderea definitivă a datelor.

Vă putem proiecta și implementa o strategie de backup imutabil end-to-end, cu testare automată — [pagina de backup și continuitate](/servicii/backup/).
