---
title: "Intune: hardening Windows de la zero, prin politici"
description: "Cum securizați toate stațiile Windows ale firmei central, prin Microsoft Intune — BitLocker, reguli ASR, firewall, Defender, Compliance Policy și Conditional Access — un baseline aplicat prin politici, nu manual, aliniat la NIS2."
date: 2026-12-16
category: "Cybersecurity"
tags: ["intune", "hardening", "windows", "mdm", "bitlocker", "nis2"]
---
Securizarea stațiilor nu se face configurând fiecare laptop manual — nu scalează, nu e consecventă și nu lasă dovezi. Se face printr-un **baseline central, aplicat prin politici**, care se propagă automat pe fiecare dispozitiv și rămâne aplicat. Pe Windows, instrumentul pentru asta este **Microsoft Intune**. Mai jos, baseline-ul de hardening pe care îl implementăm, cu rol direct în conformitatea [NIS2](/blog/ghid-conformitate-nis2-firme/).

## De ce prin politici, nu manual

Un dispozitiv administrat prin Intune primește setările de securitate la înrolare și le re-aplică periodic. Dacă un utilizator (sau un atacator) modifică o setare, Intune o readuce la starea cerută. În plus, aveți **dovada conformității** — un raport care arată câte stații respectă baseline-ul, exact ce vă cere un audit. Configurarea manuală nu vă dă niciuna dintre aceste garanții.

## 1. Criptare: BitLocker cu TPM

Prima măsură, și una obligatorie pentru NIS2: criptarea discului. Prin Intune (Endpoint security → Disk encryption) activați **BitLocker cu TPM**, cu algoritm XTS-AES 256, și — esențial — **escrow-ul cheilor de recuperare** în Entra ID. Astfel, un laptop pierdut sau furat nu înseamnă date expuse, iar cheile nu se pierd.

## 2. Reguli ASR (Attack Surface Reduction)

Regulile ASR din Microsoft Defender blochează vectorii comuni prin care intră malware-ul — macro-uri Office care lansează procese, scripturi ofuscate, procese-copil suspecte, execuție din email. Sunt printre cele mai eficiente controale raportat la efort. Le detaliem separat în [ce sunt regulile ASR și cum le activați](/blog/reguli-asr-microsoft-defender/); prin Intune se aplică mai întâi în mod **Audit**, apoi **Block**, ca să nu rupeți aplicații legitime.

## 3. Microsoft Defender + Tamper Protection

Antivirusul nu mai e suficient singur, dar rămâne un strat. Prin Intune activați protecția în cloud (cloud-delivered protection pe nivel High), network protection, PUA protection și — critic — **Tamper Protection**, care împiedică malware-ul să dezactiveze Defender. Pe stațiile fără EDR dedicat, acest baseline comportamental face diferența.

## 4. Firewall și profil de configurație

Un Configuration Profile aplică setările de bază: **Defender Firewall activ pe toate profilurile** (Domain, Private, Public) cu inbound pe Block, SmartScreen, UAC, politici de parolă și blocare ecran, dezactivarea protocoalelor de autentificare vechi (NTLMv1/LM), controlul stocării USB. Este echivalentul aplicării standardelor de hardening CIS, dar prin MDM.

## 5. Compliance Policy — verificarea că totul e aplicat

Aici multe implementări se opresc prea devreme. O **Compliance Policy** verifică periodic că dispozitivul chiar respectă cerințele (BitLocker activ, antivirus pornit, Secure Boot, versiune minimă de OS) și marchează ca *neconform* orice stație care nu le îndeplinește. Fără acest pas, nu știți dacă politicile s-au aplicat efectiv — știți doar că le-ați trimis.

## 6. Legătura cu accesul: Conditional Access

Pasul care închide cercul: legați Compliance Policy de **Conditional Access** în Entra ID. Regula devine simplă și puternică — doar un dispozitiv **conform și administrat** poate accesa datele firmei (Exchange, SharePoint, Teams). Un laptop neconform, personal sau compromis este blocat automat. Combinat cu [MFA](/blog/ce-este-mfa-autentificare-multi-factor/), accesul la date depinde acum de „cine ești” și „de pe ce dispozitiv”, nu doar de o parolă.

## Ordinea corectă de implementare

1. Înrolare dispozitive (Entra ID Join + auto-enrollment).
2. Configuration Profile + BitLocker + Defender + Firewall.
3. Reguli ASR în **Audit**, apoi **Block**.
4. Compliance Policy — întâi fără blocare, ca să vedeți starea reală a flotei.
5. Conditional Access legat de conformitate, aplicat gradual (pilot → producție).

Această ordine evită blocarea accidentală a utilizatorilor și vă dă vizibilitate înainte de aplicare. Modul în care arată tot programul la o firmă reală îl descriem în [studiul de caz de conformare NIS2](/blog/studiu-caz-nis2-productie/).

## Concluzie

Hardening-ul prin Intune transformă securitatea endpointului dintr-o colecție de setări manuale, inconsecvente și nedovedibile, într-un baseline central, auto-aplicat și auditabil. Fiecare dintre cele șase straturi acoperă o cerință NIS2, iar împreună reduc drastic suprafața de atac a flotei dumneavoastră.

Vă putem construi și administra acest baseline, cu rapoarte de conformitate — [pagina de cybersecurity](/servicii/cybersecurity/).
