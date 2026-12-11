// Continut bilingv pentru paginile de serviciu dedicate (landing comercial).
module.exports = {
  outsourcing: {
    ro: {
      metaTitle: "Externalizare IT București | Servicii IT Gestionate – NCS",
      metaDesc: "Externalizare IT pentru companii din București: administrare, suport și mentenanță IT la cost fix lunar, cu SLA. Securitate și backup incluse. Cere ofertă.",
      eyebrow: "Servicii IT gestionate",
      h1: "Externalizare IT și servicii de cybersecurity gestionate",
      lead: "NCS preia integral infrastructura IT a companiei dumneavoastră — rețea, securitate, cloud și suport — pe un contract clar, cu SLA și cost fix lunar. Un singur partener, în loc de mai mulți furnizori și un IT-ist suprasolicitat.",
      ctaPrimary: "Solicitați o ofertă",
      ctaGhost: "Discutați cu un specialist",
      introTitle: "Ce înseamnă externalizarea IT cu NCS",
      introText: "În loc să angajați și să rețineți o echipă IT internă completă — greu și scump pentru o firmă mică sau medie — ne dați nouă responsabilitatea. Monitorizăm, administrăm și securizăm totul, de la stații și servere până la rețea și cloud, cu o echipă multi-disciplinară pe care o aveți la dispoziție fără costuri de recrutare.",
      includesTitle: "Ce include contractul",
      includesLead: "Un singur abonament care acoperă tot ciclul de viață al infrastructurii dumneavoastră.",
      includes: [
        { ic: "phone", t: "Helpdesk & suport dedicat", d: "Suport pentru utilizatori pe telefon, email și remote, cu timpi de răspuns garantați prin SLA." },
        { ic: "network", t: "Administrare rețea Fortinet", d: "Firewall, switch-uri și Wi-Fi configurate, segmentate și întreținute — nu doar instalate și uitate." },
        { ic: "shield", t: "Securitate cibernetică gestionată", d: "EDR pe endpointuri, monitorizare SIEM, hardening și răspuns la incidente, fără să aveți nevoie de un SOC propriu." },
        { ic: "cloud", t: "Microsoft 365 & cloud", d: "Administrare Microsoft 365, Azure și backup cloud, cu date păstrate exclusiv în tenantul dumneavoastră." },
        { ic: "continuity", t: "Backup & recuperare", d: "Backup imutabil și plan de recuperare testat, ca un atac ransomware să nu vă oprească afacerea." },
        { ic: "report", t: "Monitorizare & rapoarte", d: "Alerte proactive 24/7 și rapoarte lunare clare despre starea infrastructurii și a securității." }
      ],
      processTitle: "Cum lucrăm",
      processLead: "Patru pași, de la prima discuție la operarea zilnică.",
      process: [
        { t: "1. Audit inițial", d: "Evaluăm infrastructura, riscurile și fluxurile de lucru. Fără audit, nu există propunere serioasă." },
        { t: "2. Propunere & SLA", d: "Primiți un plan clar, cu ce acoperim, timpi de răspuns garantați și un cost fix lunar — fără surprize." },
        { t: "3. Onboarding", d: "Preluăm controlat infrastructura: documentare, acces, instrumente de monitorizare, remedierea problemelor urgente." },
        { t: "4. Operare & rapoarte", d: "Administrăm, securizăm și optimizăm continuu, cu rapoarte lunare și revizuiri periodice." }
      ],
      slaTitle: "Timpi de răspuns garantați (SLA)",
      sla: [
        { t: "15 minute", d: "pentru incidente critice care opresc activitatea" },
        { t: "2 ore", d: "pentru probleme cu prioritate înaltă" },
        { t: "8 ore", d: "pentru solicitări standard" }
      ],
      whyTitle: "De ce externalizați IT-ul la NCS",
      why: [
        { t: "Cost fix, predictibil", d: "Un abonament lunar, nu costuri surpriză și nici salariile unei echipe interne întregi." },
        { t: "Echipă multi-disciplinară", d: "Rețea, securitate, cloud și backup — specialiști pe fiecare zonă, nu un singur om care le face pe toate." },
        { t: "Pregătiți pentru NIS2", d: "Serviciile sunt construite în jurul cerințelor NIS2 Art. 21, utile la audit și la conformitate." },
        { t: "Un singur partener", d: "Lucrăm ca o extensie a echipei dumneavoastră, nu ca încă un furnizor pe care trebuie să-l coordonați." }
      ],
      faqTitle: "Întrebări frecvente",
      faq: [
        { q: "Cât costă externalizarea IT?", a: "Depinde de numărul de utilizatori, de dispozitive și de nivelul de securitate dorit. Lucrăm cu un cost fix lunar, stabilit după auditul inițial, ca să știți exact ce plătiți. Prima consultație și evaluarea de principiu sunt gratuite." },
        { q: "Ce conține un contract de servicii IT gestionate?", a: "Contractul definește ce acoperim (suport, rețea, securitate, cloud, backup), timpii de răspuns garantați (SLA), cine ce responsabilități are și raportarea lunară. Totul e transparent, fără clauze ascunse." },
        { q: "Îmi internalizez sau îmi externalizez IT-ul?", a: "Pentru majoritatea firmelor de 10–100 de angajați, externalizarea e mai ieftină și mai robustă decât o echipă internă: aveți acces la mai mulți specialiști, fără costuri de recrutare, concedii sau plecări. O echipă internă are sens abia la scară mare sau cu cerințe foarte specifice." },
        { q: "Îmi pierd controlul asupra infrastructurii?", a: "Nu. Datele și conturile rămân ale dumneavoastră, în tenantul și pe echipamentele dumneavoastră. Noi administrăm, dar proprietatea și deciziile strategice vă aparțin." },
        { q: "Pentru ce mărime de firmă este potrivit?", a: "Serviciile sunt gândite pentru companii mici și mijlocii, de la câțiva utilizatori până la câteva sute, inclusiv firme cu mai multe sedii." }
      ],
      tech: {
        title: "Detalii tehnice: cum administrăm infrastructura",
        lead: "Externalizarea IT înseamnă instrumente, procese și controale concrete. Mai jos, ce rulează efectiv în spate.",
        blocks: [
          {
            ic: "eye",
            h: "Monitorizare și administrare (RMM)",
            p: ["Fiecare stație și server rulează un agent de administrare (RMM) prin care monitorizăm starea, aplicăm patch-uri și intervenim remote, fără să întrerupem utilizatorul."],
            list: [
              "Monitorizare 24/7 a disponibilității, resurselor și evenimentelor critice",
              "Patch management automat pentru Windows și aplicații terțe, cu ferestre și termene",
              "Inventar hardware și software mereu actualizat",
              "Automatizări și remediere proactivă a problemelor comune"
            ]
          },
          {
            ic: "phone",
            h: "Helpdesk și ticketing cu SLA",
            p: ["Suportul nu e la noroc: fiecare solicitare devine un tichet cu prioritate și timp de răspuns garantat, cu escaladare clară când e nevoie."],
            list: [
              "Suport pe telefon, email și remote, cu sesiuni securizate",
              "Prioritizare și SLA: 15 minute pentru incidente critice",
              "Escaladare către specialistul potrivit (rețea, securitate, cloud)",
              "Istoric complet al tichetelor și documentarea soluțiilor"
            ]
          },
          {
            ic: "network",
            h: "Rețea și infrastructură Fortinet",
            p: ["Administrăm rețeaua ca un întreg, nu dispozitive izolate: FortiGate, FortiSwitch și FortiAP configurate, segmentate și întreținute, cu vizibilitate centralizată."],
            list: [
              "FortiGate cu segmentare pe VLAN-uri și politici per-zonă",
              "VPN IPsec/SSL pentru acces securizat de la distanță și între sedii",
              "Wi-Fi gestionat (FortiAP) cu rețele separate pentru oaspeți și producție",
              "Loguri centralizate pe FortiAnalyzer pentru vizibilitate și audit"
            ]
          },
          {
            ic: "shield",
            h: "Securitate cibernetică gestionată",
            p: ["Securitatea e inclusă în contract, pe straturi: endpoint, identitate și email, cu monitorizare și răspuns la incidente — fără să aveți nevoie de un SOC propriu."],
            list: [
              "EDR pe stații și servere, administrat central prin Intune",
              "MFA și Conditional Access pe toate conturile",
              "Securitate email și anti-phishing pe Microsoft 365",
              "Hardening la standarde CIS și management al vulnerabilităților"
            ]
          },
          {
            ic: "continuity",
            h: "Backup și continuitate",
            p: ["Ultima linie de apărare: backup imutabil, testat, după regula 3-2-1, inclusiv pentru datele din Microsoft 365, cu obiective de recuperare agreate."],
            list: [
              "Backup imutabil (WORM), local și în cloud",
              "Backup Microsoft 365 (Exchange, SharePoint, OneDrive, Teams)",
              "Testarea periodică a restaurării, nu doar rularea job-urilor",
              "Plan de disaster recovery cu RPO/RTO definite"
            ]
          },
          {
            ic: "report",
            h: "Documentație, guvernanță și NIS2",
            p: ["Administrarea nu stă în capul unui singur om. Documentăm infrastructura și procesele, cu rapoarte lunare și măsuri aliniate la NIS2 Art. 21."],
            list: [
              "Inventar de active și documentație tehnică actualizată",
              "Runbook-uri pentru incidente și proceduri repetabile",
              "Rapoarte lunare despre starea infrastructurii și a securității",
              "Măsuri și dovezi utile direct la un audit de conformitate"
            ]
          }
        ]
      },
      closingTitle: "Scoateți IT-ul de pe lista dumneavoastră de griji",
      closingText: "Vă facem un audit și o propunere clară, cu SLA și cost fix. Prima consultație este gratuită.",
      closingCta: "Solicitați o ofertă"
    },
    en: {
      metaTitle: "IT Outsourcing Bucharest | Managed IT Services – NCS",
      metaDesc: "IT outsourcing for companies in Bucharest: IT administration, support and maintenance at a fixed monthly cost, with SLA. Security and backup included.",
      eyebrow: "Managed IT services",
      h1: "IT Outsourcing and Managed Cybersecurity Services",
      lead: "NCS takes full ownership of your company's IT infrastructure — network, security, cloud and support — on a clear contract, with an SLA and a fixed monthly cost. One partner, instead of several vendors and one overloaded IT person.",
      ctaPrimary: "Request a quote",
      ctaGhost: "Talk to a specialist",
      introTitle: "What IT outsourcing with NCS means",
      introText: "Instead of hiring and retaining a full in-house IT team — hard and expensive for a small or mid-sized company — you hand us the responsibility. We monitor, manage and secure everything, from workstations and servers to the network and cloud, with a multi-disciplinary team at your disposal and no recruitment costs.",
      includesTitle: "What the contract includes",
      includesLead: "A single subscription that covers the whole life cycle of your infrastructure.",
      includes: [
        { ic: "phone", t: "Dedicated helpdesk & support", d: "User support by phone, email and remote, with response times guaranteed by an SLA." },
        { ic: "network", t: "Fortinet network management", d: "Firewall, switches and Wi-Fi configured, segmented and maintained — not just installed and forgotten." },
        { ic: "shield", t: "Managed cybersecurity", d: "Endpoint EDR, SIEM monitoring, hardening and incident response, without needing a SOC of your own." },
        { ic: "cloud", t: "Microsoft 365 & cloud", d: "Microsoft 365, Azure and cloud backup management, with data kept exclusively in your tenant." },
        { ic: "continuity", t: "Backup & recovery", d: "Immutable backup and a tested recovery plan, so a ransomware attack doesn't stop your business." },
        { ic: "report", t: "Monitoring & reports", d: "Proactive 24/7 alerts and clear monthly reports on the state of your infrastructure and security." }
      ],
      processTitle: "How we work",
      processLead: "Four steps, from the first conversation to day-to-day operation.",
      process: [
        { t: "1. Initial audit", d: "We assess the infrastructure, the risks and the workflows. Without an audit, there's no serious proposal." },
        { t: "2. Proposal & SLA", d: "You get a clear plan — what we cover, guaranteed response times and a fixed monthly cost, with no surprises." },
        { t: "3. Onboarding", d: "We take over the infrastructure in a controlled way: documentation, access, monitoring tools, fixing urgent issues." },
        { t: "4. Operation & reports", d: "We manage, secure and continuously optimize, with monthly reports and periodic reviews." }
      ],
      slaTitle: "Guaranteed response times (SLA)",
      sla: [
        { t: "15 minutes", d: "for critical incidents that stop the business" },
        { t: "2 hours", d: "for high-priority issues" },
        { t: "8 hours", d: "for standard requests" }
      ],
      whyTitle: "Why outsource your IT to NCS",
      why: [
        { t: "Fixed, predictable cost", d: "One monthly subscription, not surprise costs or the salaries of a whole in-house team." },
        { t: "Multi-disciplinary team", d: "Network, security, cloud and backup — a specialist for each area, not one person doing it all." },
        { t: "Ready for NIS2", d: "The services are built around NIS2 Article 21 requirements, useful at audit and for compliance." },
        { t: "A single partner", d: "We work as an extension of your team, not as yet another vendor you have to coordinate." }
      ],
      faqTitle: "Frequently asked questions",
      faq: [
        { q: "How much does IT outsourcing cost?", a: "It depends on the number of users, the devices and the level of security you want. We work with a fixed monthly cost, set after the initial audit, so you know exactly what you pay. The first consultation and the in-principle assessment are free." },
        { q: "What's in a managed IT services contract?", a: "The contract defines what we cover (support, network, security, cloud, backup), the guaranteed response times (SLA), who is responsible for what, and the monthly reporting. Everything is transparent, with no hidden clauses." },
        { q: "Should I keep IT in-house or outsource it?", a: "For most companies of 10–100 employees, outsourcing is cheaper and more robust than an in-house team: you get access to more specialists, with no recruitment costs, holidays or departures. An in-house team makes sense only at large scale or with very specific needs." },
        { q: "Do I lose control of my infrastructure?", a: "No. Your data and accounts stay yours, in your tenant and on your equipment. We manage it, but ownership and strategic decisions remain with you." },
        { q: "What company size is this for?", a: "The services are designed for small and mid-sized companies, from a few users to a few hundred, including companies with multiple sites." }
      ],
      tech: {
        title: "Technical detail: how we run the infrastructure",
        lead: "IT outsourcing means concrete tools, processes and controls. Here is what actually runs behind the scenes.",
        blocks: [
          {
            ic: "eye",
            h: "Monitoring and management (RMM)",
            p: ["Every workstation and server runs a management agent (RMM) through which we monitor health, apply patches and intervene remotely, without interrupting the user."],
            list: [
              "24/7 monitoring of availability, resources and critical events",
              "Automatic patch management for Windows and third-party apps, with windows and deadlines",
              "Always up-to-date hardware and software inventory",
              "Automation and proactive remediation of common issues"
            ]
          },
          {
            ic: "phone",
            h: "Helpdesk and ticketing with SLA",
            p: ["Support is not left to chance: every request becomes a ticket with a priority and a guaranteed response time, with clear escalation when needed."],
            list: [
              "Support by phone, email and remote, over secure sessions",
              "Prioritization and SLA: 15 minutes for critical incidents",
              "Escalation to the right specialist (network, security, cloud)",
              "Full ticket history and documented solutions"
            ]
          },
          {
            ic: "network",
            h: "Network and Fortinet infrastructure",
            p: ["We manage the network as a whole, not isolated devices: FortiGate, FortiSwitch and FortiAP configured, segmented and maintained, with centralized visibility."],
            list: [
              "FortiGate with VLAN segmentation and per-zone policies",
              "IPsec/SSL VPN for secure remote and site-to-site access",
              "Managed Wi-Fi (FortiAP) with separate networks for guests and production",
              "Centralized logs on FortiAnalyzer for visibility and audit"
            ]
          },
          {
            ic: "shield",
            h: "Managed cybersecurity",
            p: ["Security is included in the contract, in layers: endpoint, identity and email, with monitoring and incident response — without needing a SOC of your own."],
            list: [
              "EDR on workstations and servers, managed centrally through Intune",
              "MFA and Conditional Access on all accounts",
              "Email security and anti-phishing on Microsoft 365",
              "CIS-standard hardening and vulnerability management"
            ]
          },
          {
            ic: "continuity",
            h: "Backup and continuity",
            p: ["The last line of defense: immutable, tested backup following the 3-2-1 rule, including for Microsoft 365 data, with agreed recovery objectives."],
            list: [
              "Immutable backup (WORM), local and in the cloud",
              "Microsoft 365 backup (Exchange, SharePoint, OneDrive, Teams)",
              "Periodic restore testing, not just running the jobs",
              "A disaster recovery plan with defined RPO/RTO"
            ]
          },
          {
            ic: "report",
            h: "Documentation, governance and NIS2",
            p: ["Management does not live in one person's head. We document the infrastructure and the processes, with monthly reports and measures aligned with NIS2 Article 21."],
            list: [
              "Asset inventory and up-to-date technical documentation",
              "Runbooks for incidents and repeatable procedures",
              "Monthly reports on infrastructure and security status",
              "Measures and evidence directly useful at a compliance audit"
            ]
          }
        ]
      },
      closingTitle: "Take IT off your list of worries",
      closingText: "We'll give you an audit and a clear proposal, with an SLA and a fixed cost. The first consultation is free.",
      closingCta: "Request a quote"
    }
  },

  m365: {
    ro: {
      metaTitle: "Microsoft 365 pentru Companii | Implementare & Migrare – NCS",
      metaDesc: "Microsoft 365 pentru companii: implementare, migrare email și date fără downtime, licențiere corectă, securitate (Defender, MFA) și backup M365.",
      eyebrow: "Microsoft 365",
      h1: "Soluții Microsoft 365 pentru compania dumneavoastră",
      lead: "Implementăm, migrăm și administrăm Microsoft 365 complet — de la licențiere corectă și migrarea fără downtime, până la securizare și backup. Partener Microsoft, cu datele dumneavoastră păstrate exclusiv în propriul tenant.",
      ctaPrimary: "Solicitați o ofertă",
      ctaGhost: "Discutați cu un specialist",
      introTitle: "Microsoft 365, făcut corect de la început",
      introText: "Microsoft 365 nu înseamnă doar email și Office. Înseamnă identitate, colaborare, securitate și conformitate, toate într-un singur ecosistem. Diferența dintre un tenant configurat corect și unul lăsat pe setările implicite se vede la primul atac de phishing sau la prima pierdere de date. Noi îl configurăm corect de la început.",
      includesTitle: "Ce acoperim",
      includesLead: "De la prima licență până la administrarea zilnică a tenantului.",
      includes: [
        { ic: "cloud", t: "Implementare & configurare tenant", d: "Setarea completă a Microsoft 365: domeniu, identități, politici și bune practici de securitate din prima zi." },
        { ic: "continuity", t: "Migrare fără downtime", d: "Mutăm email, fișiere și date de pe sisteme vechi sau alt furnizor, cu plan de backup, testare și rollback." },
        { ic: "report", t: "Licențiere corectă", d: "Vă alegem planul potrivit (Business Premium, E3 sau E5), fără să plătiți licențe de care nu aveți nevoie." },
        { ic: "shield", t: "Securitate Microsoft 365", d: "MFA, Conditional Access, Defender XDR și Intune — protecție anti-phishing și control pe fiecare cont și dispozitiv." },
        { ic: "collab", t: "Teams, SharePoint & Exchange", d: "Colaborare securizată de oriunde, cu permisiuni și politici de partajare configurate corect." },
        { ic: "lock", t: "Backup Microsoft 365", d: "Microsoft nu vă face backup la date. Noi adăugăm backup imutabil pentru email, OneDrive, SharePoint și Teams." }
      ],
      processTitle: "Cum decurge o implementare",
      processLead: "Un proces controlat, fără întreruperea activității.",
      process: [
        { t: "1. Evaluare", d: "Analizăm ce folosiți acum, câți utilizatori aveți și ce date trebuie migrate." },
        { t: "2. Plan de licențiere", d: "Stabilim planul M365 potrivit și estimăm costul lunar real, fără licențe în plus." },
        { t: "3. Migrare", d: "Mutăm email și date în ferestre controlate, cu backup și testare, ca utilizatorii să nu simtă întreruperi." },
        { t: "4. Hardening & administrare", d: "Securizăm tenantul și rămânem să-l administrăm, cu suport continuu și revizuiri periodice." }
      ],
      whyTitle: "De ce NCS pentru Microsoft 365",
      why: [
        { t: "Partener Microsoft", d: "Implementări făcute în producție, nu pe hârtie — pentru companii reale din România." },
        { t: "Datele rămân ale dumneavoastră", d: "Totul stă în propriul tenant M365. Noi administrăm, nu deținem datele." },
        { t: "Securitate + conformitate", d: "Configurăm M365 aliniat cu cerințele NIS2 și cu bune practici de securitate, nu pe setările implicite." },
        { t: "Suport în română", d: "O echipă locală care răspunde rapid, nu un call center dintr-o altă zonă orară." }
      ],
      faqTitle: "Întrebări frecvente",
      faq: [
        { q: "Ce licență Microsoft 365 îmi trebuie?", a: "Pentru majoritatea firmelor mici și medii, Microsoft 365 Business Premium oferă cel mai bun raport, pentru că include și securitatea (Defender, Intune, Conditional Access). E3/E5 au sens la peste 300 de utilizatori sau cu cerințe avansate de conformitate. Vă recomandăm planul după o scurtă evaluare." },
        { q: "Cât durează o migrare pe Microsoft 365?", a: "Depinde de volumul de date și de numărul de utilizatori. Pentru o firmă tipică de 10–50 de persoane, migrarea durează de obicei câteva zile, planificată în ferestre care nu vă opresc activitatea." },
        { q: "Datele mele rămân ale mele?", a: "Da. Totul stă în propriul dumneavoastră tenant Microsoft 365. Noi îl administrăm, dar datele, conturile și deciziile vă aparțin integral." },
        { q: "Microsoft face backup la datele mele?", a: "Nu la nivelul la care credeți. Coșul de reciclare și retenția Microsoft sunt limitate (zile, nu luni) și nu vă protejează de ransomware sau ștergeri masive. De aceea adăugăm backup imutabil separat." },
        { q: "Microsoft 365 sau Google Workspace?", a: "Ambele sunt bune, dar pentru firmele care folosesc Office, au nevoie de securitate integrată (Defender, Intune) și de conformitate NIS2, Microsoft 365 este de obicei alegerea mai completă." }
      ],
      tech: {
        title: "Detalii tehnice: cum configurăm Microsoft 365",
        lead: "Diferența dintre un tenant pe setări implicite și unul configurat corect stă în detalii. Mai jos, ce implementăm concret.",
        blocks: [
          {
            ic: "key",
            h: "Identitate și acces (Entra ID)",
            p: ["Identitatea e noul perimetru. Configurăm autentificarea și accesul astfel încât o parolă compromisă să nu însemne acces în tenant."],
            list: [
              "MFA pe toate conturile, cu metode rezistente la phishing pe cele privilegiate",
              "Conditional Access după dispozitiv, locație și nivel de risc",
              "Blocarea protocoalelor de autentificare vechi (legacy auth)",
              "PIM pentru rolurile de administrator și conturi break-glass",
              "Self-service password reset (SSPR) cu politici de parole robuste"
            ]
          },
          {
            ic: "mail",
            h: "Securitate email (Defender for Office 365)",
            p: ["Emailul e principala poartă de intrare. Securizăm Exchange Online dincolo de filtrul standard și autentificăm corect domeniul."],
            list: [
              "Safe Links și Safe Attachments împotriva linkurilor și atașamentelor malițioase",
              "Protecție anti-phishing și anti-impersonation",
              "SPF, DKIM și DMARC configurate corect pe domeniu",
              "Politici anti-spam și anti-malware, cu carantină și rapoarte"
            ]
          },
          {
            ic: "shield",
            h: "Dispozitive și endpoint (Intune)",
            p: ["Legăm accesul de dispozitive conforme: doar un endpoint administrat și securizat ajunge la datele firmei."],
            list: [
              "Înrolare și administrare a dispozitivelor prin Intune (MDM/MAM)",
              "Compliance policies legate de Conditional Access",
              "BitLocker cu TPM și reguli ASR aplicate prin politici",
              "Distribuția și actualizarea aplicațiilor, centralizat"
            ]
          },
          {
            ic: "continuity",
            h: "Migrare fără downtime",
            p: ["Mutăm email și date în ferestre controlate, cu plan de backup, testare și rollback, ca utilizatorii să nu simtă întreruperi."],
            list: [
              "Migrare cutover sau hibridă, în funcție de volum și cerințe",
              "Gestionarea corectă a DNS: MX, Autodiscover, SPF/DKIM",
              "Coexistență temporară acolo unde e nevoie, fără pierdere de mail",
              "Validare și backup înainte de tăierea finală (cutover)"
            ]
          },
          {
            ic: "collab",
            h: "Colaborare și guvernarea datelor",
            p: ["Teams, SharePoint și OneDrive aduc colaborare, dar și risc de partajare necontrolată. Le configurăm cu politici clare și, unde e cazul, cu protecția datelor din Purview."],
            list: [
              "Politici de partajare externă și permisiuni pe SharePoint/Teams",
              "Sensitivity labels pentru clasificarea și criptarea documentelor",
              "DLP pentru date sensibile (ex. CNP, IBAN)",
              "Retenție și arhivare conform cerințelor legale"
            ]
          },
          {
            ic: "cloud",
            h: "Backup Microsoft 365",
            p: ["Microsoft garantează disponibilitatea serviciului, nu recuperarea datelor pe termen lung — coșul de reciclare ține doar 30–93 de zile. Adăugăm un backup M365 dedicat."],
            list: [
              "Exchange Online, SharePoint, OneDrive și Teams",
              "Restaurare punctuală (point-in-time) și la nivel de element",
              "Copie imutabilă, stocată separat de tenant",
              "Retenție lungă, dincolo de limitele native M365"
            ]
          }
        ]
      },
      closingTitle: "Microsoft 365, configurat și securizat corect",
      closingText: "Vă facem o evaluare și o propunere de licențiere și migrare. Prima consultație este gratuită.",
      closingCta: "Solicitați o ofertă"
    },
    en: {
      metaTitle: "Microsoft 365 for Companies | Setup & Migration – NCS",
      metaDesc: "Microsoft 365 for companies: setup, email and data migration with no downtime, right-sized licensing, security (Defender, MFA) and M365 backup.",
      eyebrow: "Microsoft 365",
      h1: "Microsoft 365 Solutions for Your Company",
      lead: "We implement, migrate and manage Microsoft 365 end to end — from right-sized licensing and downtime-free migration to hardening and backup. A Microsoft partner, with your data kept exclusively in your own tenant.",
      ctaPrimary: "Request a quote",
      ctaGhost: "Talk to a specialist",
      introTitle: "Microsoft 365, done right from the start",
      introText: "Microsoft 365 isn't just email and Office. It's identity, collaboration, security and compliance, all in one ecosystem. The difference between a properly configured tenant and one left on defaults shows at the first phishing attack or the first data loss. We configure it right from the start.",
      includesTitle: "What we cover",
      includesLead: "From the first licence to day-to-day tenant administration.",
      includes: [
        { ic: "cloud", t: "Tenant setup & configuration", d: "Full Microsoft 365 setup: domain, identities, policies and security best practices from day one." },
        { ic: "continuity", t: "Downtime-free migration", d: "We move email, files and data from old systems or another provider, with a backup, testing and rollback plan." },
        { ic: "report", t: "Right-sized licensing", d: "We pick the right plan for you (Business Premium, E3 or E5), without paying for licences you don't need." },
        { ic: "shield", t: "Microsoft 365 security", d: "MFA, Conditional Access, Defender XDR and Intune — anti-phishing protection and control on every account and device." },
        { ic: "collab", t: "Teams, SharePoint & Exchange", d: "Secure collaboration from anywhere, with permissions and sharing policies configured correctly." },
        { ic: "lock", t: "Microsoft 365 backup", d: "Microsoft does not back up your data. We add immutable backup for email, OneDrive, SharePoint and Teams." }
      ],
      processTitle: "How an implementation works",
      processLead: "A controlled process, without disrupting your business.",
      process: [
        { t: "1. Assessment", d: "We look at what you use now, how many users you have and what data needs migrating." },
        { t: "2. Licensing plan", d: "We settle on the right M365 plan and estimate the real monthly cost, with no extra licences." },
        { t: "3. Migration", d: "We move email and data in controlled windows, with backup and testing, so users feel no interruption." },
        { t: "4. Hardening & management", d: "We secure the tenant and stay on to manage it, with continuous support and periodic reviews." }
      ],
      whyTitle: "Why NCS for Microsoft 365",
      why: [
        { t: "Microsoft partner", d: "Implementations done in production, not on paper — for real companies in Romania." },
        { t: "Your data stays yours", d: "Everything sits in your own M365 tenant. We manage it, we don't own the data." },
        { t: "Security + compliance", d: "We configure M365 aligned with NIS2 requirements and security best practices, not on defaults." },
        { t: "Local support", d: "A local team that responds fast, not a call center in another time zone." }
      ],
      faqTitle: "Frequently asked questions",
      faq: [
        { q: "Which Microsoft 365 licence do I need?", a: "For most small and mid-sized companies, Microsoft 365 Business Premium offers the best value, because it also includes security (Defender, Intune, Conditional Access). E3/E5 make sense above 300 users or with advanced compliance needs. We recommend the plan after a short assessment." },
        { q: "How long does a Microsoft 365 migration take?", a: "It depends on the data volume and the number of users. For a typical company of 10–50 people, a migration usually takes a few days, planned in windows that don't stop your business." },
        { q: "Does my data stay mine?", a: "Yes. Everything sits in your own Microsoft 365 tenant. We manage it, but the data, accounts and decisions remain entirely yours." },
        { q: "Does Microsoft back up my data?", a: "Not to the extent you might think. Microsoft's recycle bin and retention are limited (days, not months) and don't protect you from ransomware or mass deletion. That's why we add separate immutable backup." },
        { q: "Microsoft 365 or Google Workspace?", a: "Both are good, but for companies that use Office, need integrated security (Defender, Intune) and NIS2 compliance, Microsoft 365 is usually the more complete choice." }
      ],
      tech: {
        title: "Technical detail: how we configure Microsoft 365",
        lead: "The difference between a tenant on defaults and one configured properly lies in the details. Here is what we implement concretely.",
        blocks: [
          {
            ic: "key",
            h: "Identity and access (Entra ID)",
            p: ["Identity is the new perimeter. We configure authentication and access so that a compromised password does not mean access to the tenant."],
            list: [
              "MFA on all accounts, with phishing-resistant methods on privileged ones",
              "Conditional Access based on device, location and risk level",
              "Blocking of legacy authentication protocols",
              "PIM for admin roles and break-glass accounts",
              "Self-service password reset (SSPR) with strong password policies"
            ]
          },
          {
            ic: "mail",
            h: "Email security (Defender for Office 365)",
            p: ["Email is the main entry point. We secure Exchange Online beyond the standard filter and authenticate the domain correctly."],
            list: [
              "Safe Links and Safe Attachments against malicious links and attachments",
              "Anti-phishing and anti-impersonation protection",
              "SPF, DKIM and DMARC correctly configured on the domain",
              "Anti-spam and anti-malware policies, with quarantine and reports"
            ]
          },
          {
            ic: "shield",
            h: "Devices and endpoint (Intune)",
            p: ["We tie access to compliant devices: only a managed, secured endpoint reaches company data."],
            list: [
              "Device enrollment and management through Intune (MDM/MAM)",
              "Compliance policies tied into Conditional Access",
              "BitLocker with TPM and ASR rules applied through policy",
              "Centralized app deployment and updates"
            ]
          },
          {
            ic: "continuity",
            h: "Downtime-free migration",
            p: ["We move email and data in controlled windows, with a backup, testing and rollback plan, so users feel no interruption."],
            list: [
              "Cutover or hybrid migration, depending on volume and requirements",
              "Correct DNS handling: MX, Autodiscover, SPF/DKIM",
              "Temporary coexistence where needed, with no mail loss",
              "Validation and backup before the final cutover"
            ]
          },
          {
            ic: "collab",
            h: "Collaboration and data governance",
            p: ["Teams, SharePoint and OneDrive bring collaboration, but also the risk of uncontrolled sharing. We configure them with clear policies and, where needed, with Purview data protection."],
            list: [
              "External sharing policies and permissions on SharePoint/Teams",
              "Sensitivity labels to classify and encrypt documents",
              "DLP for sensitive data (e.g. national ID, IBAN)",
              "Retention and archiving per legal requirements"
            ]
          },
          {
            ic: "cloud",
            h: "Microsoft 365 backup",
            p: ["Microsoft guarantees service availability, not long-term data recovery — the recycle bin keeps it for only 30–93 days. We add a dedicated M365 backup."],
            list: [
              "Exchange Online, SharePoint, OneDrive and Teams",
              "Point-in-time and item-level restore",
              "An immutable copy, stored separately from the tenant",
              "Long retention, beyond native M365 limits"
            ]
          }
        ]
      },
      closingTitle: "Microsoft 365, configured and secured properly",
      closingText: "We'll give you an assessment and a licensing and migration proposal. The first consultation is free.",
      closingCta: "Request a quote"
    }
  },

  cybersecurity: {
    ro: {
      metaTitle: "Cybersecurity și Securitate IT pentru Companii – NCS",
      metaDesc: "Servicii cybersecurity pentru companii: protecție endpoint EDR, firewall Fortinet, audit de securitate și monitorizare. Partener Fortinet și Bitdefender.",
      eyebrow: "Securitate cibernetică gestionată",
      h1: "Servicii de cybersecurity pentru companii",
      lead: "Un singur atac de ransomware sau o breșă de email vă poate opri afacerea zile întregi. NCS securizează toate straturile — endpoint, rețea, email și identitate — cu tehnologii enterprise Fortinet, Microsoft și Bitdefender și monitorizare continuă.",
      ctaPrimary: "Solicitați o evaluare",
      ctaGhost: "Discutați cu un specialist",
      introTitle: "Ce înseamnă cybersecurity cu NCS",
      introText: "Securitatea cibernetică nu e un produs pe care îl cumperi o dată, ci un proces continuu. Acoperim toate căile prin care intră atacatorii — stații, servere, rețea, email și conturi — cu protecție pe straturi, monitorizare și răspuns la incidente, aliniate la cerințele NIS2.",
      includesTitle: "Ce acoperim",
      includesLead: "Protecție pe fiecare strat prin care o firmă poate fi atacată.",
      includes: [
        { ic: "shield", t: "Protecție endpoint & EDR", d: "EDR pe stații și servere (Bitdefender, Microsoft Defender) care detectează și oprește atacuri în timp real, nu doar viruși cunoscuți." },
        { ic: "network", t: "Firewall & securitate rețea", d: "Firewall Fortinet, segmentare și filtrare de trafic, ca o breșă pe un dispozitiv să nu se extindă în toată rețeaua." },
        { ic: "mail", t: "Securitate email & anti-phishing", d: "Protecție Microsoft 365 și Defender împotriva phishing-ului, principala poartă de intrare a atacatorilor." },
        { ic: "eye", t: "Monitorizare & răspuns la incidente", d: "Urmărim continuu evenimentele de securitate și răspundem la incidente, fără să aveți nevoie de un SOC propriu." },
        { ic: "security", t: "Audit & management vulnerabilități", d: "Scanări periodice, hardening și prioritizarea vulnerabilităților, ca să închideți găurile înainte să le găsească atacatorii." },
        { ic: "key", t: "MFA & control acces", d: "Autentificare multi-factor, politici de acces și privilegii minime, ca o parolă compromisă să nu însemne acces în sistem." }
      ],
      processTitle: "Cum lucrăm",
      processLead: "De la evaluarea riscului la protecție continuă.",
      process: [
        { t: "1. Audit de securitate", d: "Evaluăm postura actuală: endpointuri, rețea, identități, email și backup. Aflăm exact unde sunteți expuși." },
        { t: "2. Plan & implementare", d: "Prioritizăm riscurile și implementăm măsurile — EDR, firewall, MFA, hardening — pe straturi, de la cele mai critice." },
        { t: "3. Monitorizare", d: "Urmărim continuu alertele de securitate și starea protecției, cu rapoarte clare și alerte proactive." },
        { t: "4. Răspuns & îmbunătățire", d: "Când apare un incident, răspundem rapid după un plan; apoi ajustăm măsurile ca să nu se repete." }
      ],
      slaTitle: "Timpi de răspuns la incidente (SLA)",
      sla: [
        { t: "15 minute", d: "pentru incidente critice de securitate" },
        { t: "2 ore", d: "pentru alerte cu prioritate înaltă" },
        { t: "8 ore", d: "pentru solicitări standard" }
      ],
      whyTitle: "De ce NCS pentru cybersecurity",
      why: [
        { t: "Parteneri de top", d: "Fortinet, Microsoft și Bitdefender — tehnologii enterprise, nu soluții improvizate." },
        { t: "Fără SOC propriu", d: "Monitorizare și expertiză de securitate ca serviciu, fără costul unei echipe interne dedicate." },
        { t: "Aliniat NIS2", d: "Măsurile acoperă cerințele NIS2 Art. 21 și sunt utile direct la audit și conformitate." },
        { t: "Protecție pe straturi", d: "Securizăm endpoint, rețea, email și identitate — toate căile de atac, nu un singur punct." }
      ],
      faqTitle: "Întrebări frecvente",
      faq: [
        { q: "Cât costă serviciile de cybersecurity?", a: "Depinde de numărul de utilizatori și dispozitive și de nivelul de protecție dorit. După un audit inițial primiți un plan clar, cu cost fix lunar. Prima evaluare este gratuită." },
        { q: "Care e diferența dintre antivirus și EDR?", a: "Antivirusul clasic recunoaște fișiere malițioase cunoscute. EDR (Endpoint Detection & Response) urmărește comportamentul și oprește și atacuri noi, necunoscute, inclusiv ransomware și tehnici fără fișier. Pentru o firmă, EDR nu mai e opțional." },
        { q: "Avem nevoie de un SOC propriu?", a: "Nu neapărat. Un SOC intern cu monitorizare 24/7 e scump și greu de menținut. Oferim monitorizarea și răspunsul la incidente ca serviciu, la un cost mult mai mic decât o echipă proprie." },
        { q: "Cum ne protejăm de ransomware?", a: "Pe mai multe straturi: EDR pe endpointuri, segmentare de rețea, securizarea email-ului, MFA și — esențial — backup imutabil pe care atacatorul nu-l poate șterge. Niciun strat singur nu e suficient." },
        { q: "Faceți audit de securitate și teste de penetrare?", a: "Da. Facem audituri de securitate și scanări de vulnerabilități periodice, cu raport și plan de remediere prioritizat. Testarea de penetrare o oferim ca serviciu separat, la cerere." }
      ],
      tech: {
        title: "Detalii tehnice: ce implementăm, concret",
        lead: "Fiecare strat de protecție înseamnă controale și configurări specifice. Mai jos, ce punem efectiv în practică.",
        blocks: [
          {
            ic: "shield",
            h: "Protecție endpoint (EDR/XDR)",
            p: ["Administrăm EDR pe stații și servere — Microsoft Defender for Endpoint sau Bitdefender GravityZone — cu detecție comportamentală, nu doar semnături. Politicile se aplică centralizat prin Microsoft Intune sau consola de management, nu manual per-dispozitiv."],
            list: [
              "Reguli ASR care blochează macro-uri Office, scripturi ofuscate și procese-copil suspecte",
              "Controlled Folder Access și protecție dedicată anti-ransomware pe folderele critice",
              "Tamper Protection activat, ca malware-ul să nu poată opri antivirusul",
              "BitLocker cu TPM pe toate dispozitivele, cu escrow al cheilor de recuperare",
              "Izolarea automată din rețea a unui endpoint compromis"
            ]
          },
          {
            ic: "network",
            h: "Rețea și firewall Fortinet",
            p: ["Configurăm FortiGate cu segmentare pe VLAN-uri și politici per-zonă, ca o breșă pe un dispozitiv să nu se propage în toată rețeaua. Inspecția de trafic merge mult dincolo de un simplu router."],
            list: [
              "IPS/IDS pentru detecția și blocarea exploit-urilor cunoscute",
              "Inspecție SSL/TLS și filtrare web pe categorii",
              "Application control și blocare geografică a traficului nedorit",
              "Segmentare separată pentru birouri, servere, producție/OT și dispozitive IoT",
              "VPN IPsec și SSL pentru acces securizat de la distanță și între sedii"
            ]
          },
          {
            ic: "key",
            h: "Identitate și control acces (Entra ID)",
            p: ["Compromiterea unei parole nu trebuie să însemne acces în sistem. Implementăm autentificare puternică și acces condiționat, cu principiul privilegiului minim."],
            list: [
              "MFA pe toate conturile, cu metode rezistente la phishing pe cele privilegiate",
              "Conditional Access după conformitatea dispozitivului, locație și nivel de risc",
              "Blocarea protocoalelor de autentificare vechi (legacy auth)",
              "PIM pentru rolurile de administrator — activare la cerere, cu durată limitată",
              "Conturi break-glass separate și monitorizate"
            ]
          },
          {
            ic: "mail",
            h: "Securitate email și anti-phishing",
            p: ["Emailul rămâne principala poartă de intrare a atacatorilor. Securizăm Microsoft 365 cu Defender for Office 365 și cu autentificarea corectă a domeniului."],
            list: [
              "Safe Links și Safe Attachments împotriva linkurilor și atașamentelor malițioase",
              "Protecție anti-impersonation și anti-spoofing",
              "SPF, DKIM și DMARC configurate corect pe domeniu",
              "Filtrare anti-spam și anti-malware, cu carantină și rapoarte",
              "Campanii simulate de phishing pentru instruirea angajaților"
            ]
          },
          {
            ic: "eye",
            h: "Monitorizare, logare și răspuns la incidente",
            p: ["Fără vizibilitate nu există detecție — iar NIS2 cere notificarea unui incident semnificativ în 24 de ore. Centralizăm logurile, le corelăm și le monitorizăm, cu alertare și un plan de răspuns.", "Pe infrastructură Fortinet folosim FortiAnalyzer pentru agregarea și corelarea logurilor; acolo unde e nevoie, adăugăm un SIEM pentru corelare multi-sursă."],
            list: [
              "Colectare centralizată a logurilor de pe firewall, endpointuri și servere",
              "Alertare proactivă pe evenimentele de securitate relevante",
              "Plan de răspuns la incidente cu roluri și fluxul de notificare DNSC",
              "Triaj al alertelor, ca echipa să nu se înece în zgomot"
            ]
          },
          {
            ic: "security",
            h: "Audit, hardening și management vulnerabilități",
            p: ["Închidem găurile înainte să le găsească atacatorii, printr-un ciclu continuu de evaluare și remediere, aliniat la cerințele NIS2 Art. 21."],
            list: [
              "Scanări periodice de vulnerabilități, interne și externe",
              "Hardening la standarde CIS/BSI, aplicat prin politici",
              "Patch management cu termene (ex. vulnerabilități critice în 14 zile)",
              "Prioritizarea remedierii după CVSS și expunerea reală",
              "Documentație de conformitate utilă direct la audit"
            ]
          }
        ]
      },
      closingTitle: "Securizați-vă afacerea înainte să fie prea târziu",
      closingText: "Vă facem un audit de securitate și o propunere clară, cu cost fix. Prima evaluare este gratuită.",
      closingCta: "Solicitați o evaluare"
    },
    en: {
      metaTitle: "Cybersecurity & IT Security for Companies – NCS",
      metaDesc: "Cybersecurity services for companies: endpoint protection (EDR), Fortinet firewall, security audits and monitoring. Fortinet and Bitdefender partner.",
      eyebrow: "Managed cybersecurity",
      h1: "Cybersecurity services for companies",
      lead: "A single ransomware attack or email breach can stop your business for days. NCS secures every layer — endpoint, network, email and identity — with enterprise technology from Fortinet, Microsoft and Bitdefender, and continuous monitoring.",
      ctaPrimary: "Request an assessment",
      ctaGhost: "Talk to a specialist",
      introTitle: "What cybersecurity with NCS means",
      introText: "Cybersecurity isn't a product you buy once, it's a continuous process. We cover every path attackers use — workstations, servers, network, email and accounts — with layered protection, monitoring and incident response, aligned with NIS2 requirements.",
      includesTitle: "What we cover",
      includesLead: "Protection on every layer a company can be attacked through.",
      includes: [
        { ic: "shield", t: "Endpoint protection & EDR", d: "EDR on workstations and servers (Bitdefender, Microsoft Defender) that detects and stops attacks in real time, not just known viruses." },
        { ic: "network", t: "Firewall & network security", d: "Fortinet firewall, segmentation and traffic filtering, so a breach on one device doesn't spread across the whole network." },
        { ic: "mail", t: "Email security & anti-phishing", d: "Microsoft 365 and Defender protection against phishing, the main entry point for attackers." },
        { ic: "eye", t: "Monitoring & incident response", d: "We continuously watch security events and respond to incidents, without you needing a SOC of your own." },
        { ic: "security", t: "Audit & vulnerability management", d: "Periodic scans, hardening and vulnerability prioritization, so you close the gaps before attackers find them." },
        { ic: "key", t: "MFA & access control", d: "Multi-factor authentication, access policies and least privilege, so a compromised password doesn't mean access to your systems." }
      ],
      processTitle: "How we work",
      processLead: "From risk assessment to continuous protection.",
      process: [
        { t: "1. Security audit", d: "We assess your current posture: endpoints, network, identities, email and backup. We find exactly where you're exposed." },
        { t: "2. Plan & implementation", d: "We prioritize risks and implement the measures — EDR, firewall, MFA, hardening — layer by layer, starting with the most critical." },
        { t: "3. Monitoring", d: "We continuously watch security alerts and the state of your protection, with clear reports and proactive alerts." },
        { t: "4. Response & improvement", d: "When an incident happens we respond fast to a plan, then adjust the measures so it doesn't repeat." }
      ],
      slaTitle: "Incident response times (SLA)",
      sla: [
        { t: "15 minutes", d: "for critical security incidents" },
        { t: "2 hours", d: "for high-priority alerts" },
        { t: "8 hours", d: "for standard requests" }
      ],
      whyTitle: "Why NCS for cybersecurity",
      why: [
        { t: "Top-tier partners", d: "Fortinet, Microsoft and Bitdefender — enterprise technology, not improvised solutions." },
        { t: "No SOC of your own", d: "Monitoring and security expertise as a service, without the cost of a dedicated in-house team." },
        { t: "NIS2-aligned", d: "The measures cover NIS2 Article 21 requirements and are directly useful at audit and for compliance." },
        { t: "Layered protection", d: "We secure endpoint, network, email and identity — every attack path, not a single point." }
      ],
      faqTitle: "Frequently asked questions",
      faq: [
        { q: "How much do cybersecurity services cost?", a: "It depends on the number of users and devices and the level of protection you want. After an initial audit you get a clear plan with a fixed monthly cost. The first assessment is free." },
        { q: "What's the difference between antivirus and EDR?", a: "Classic antivirus recognizes known malicious files. EDR (Endpoint Detection & Response) watches behavior and stops new, unknown attacks too, including ransomware and fileless techniques. For a company, EDR is no longer optional." },
        { q: "Do we need a SOC of our own?", a: "Not necessarily. An in-house SOC with 24/7 monitoring is expensive and hard to maintain. We provide monitoring and incident response as a service, at a far lower cost than your own team." },
        { q: "How do we protect against ransomware?", a: "On several layers: endpoint EDR, network segmentation, email security, MFA and — crucially — immutable backup the attacker can't delete. No single layer is enough." },
        { q: "Do you do security audits and penetration tests?", a: "Yes. We run periodic security audits and vulnerability scans, with a report and a prioritized remediation plan. Penetration testing is offered as a separate service on request." }
      ],
      tech: {
        title: "Technical detail: what we implement, concretely",
        lead: "Each protection layer means specific controls and configuration. Here is what we actually put in place.",
        blocks: [
          {
            ic: "shield",
            h: "Endpoint protection (EDR/XDR)",
            p: ["We manage EDR on workstations and servers — Microsoft Defender for Endpoint or Bitdefender GravityZone — with behavioral detection, not just signatures. Policies are applied centrally through Microsoft Intune or the management console, not by hand per device."],
            list: [
              "ASR rules that block Office macros, obfuscated scripts and suspicious child processes",
              "Controlled Folder Access and dedicated anti-ransomware protection on critical folders",
              "Tamper Protection enabled, so malware cannot disable the antivirus",
              "BitLocker with TPM on every device, with recovery-key escrow",
              "Automatic network isolation of a compromised endpoint"
            ]
          },
          {
            ic: "network",
            h: "Network and Fortinet firewall",
            p: ["We configure FortiGate with VLAN segmentation and per-zone policies, so a breach on one device does not spread across the whole network. Traffic inspection goes far beyond a simple router."],
            list: [
              "IPS/IDS to detect and block known exploits",
              "SSL/TLS inspection and category-based web filtering",
              "Application control and geo-blocking of unwanted traffic",
              "Separate segmentation for offices, servers, production/OT and IoT devices",
              "IPsec and SSL VPN for secure remote and site-to-site access"
            ]
          },
          {
            ic: "key",
            h: "Identity and access control (Entra ID)",
            p: ["A compromised password must not mean access to your systems. We implement strong authentication and conditional access, with least privilege."],
            list: [
              "MFA on all accounts, with phishing-resistant methods on privileged ones",
              "Conditional Access based on device compliance, location and risk level",
              "Blocking of legacy authentication protocols",
              "PIM for admin roles — just-in-time activation, with limited duration",
              "Separate, monitored break-glass accounts"
            ]
          },
          {
            ic: "mail",
            h: "Email security and anti-phishing",
            p: ["Email remains the main entry point for attackers. We secure Microsoft 365 with Defender for Office 365 and correct domain authentication."],
            list: [
              "Safe Links and Safe Attachments against malicious links and attachments",
              "Anti-impersonation and anti-spoofing protection",
              "SPF, DKIM and DMARC correctly configured on the domain",
              "Anti-spam and anti-malware filtering, with quarantine and reports",
              "Simulated phishing campaigns to train staff"
            ]
          },
          {
            ic: "eye",
            h: "Monitoring, logging and incident response",
            p: ["Without visibility there is no detection — and NIS2 requires notifying a significant incident within 24 hours. We centralize, correlate and monitor logs, with alerting and a response plan.", "On Fortinet infrastructure we use FortiAnalyzer to aggregate and correlate logs; where needed, we add a SIEM for multi-source correlation."],
            list: [
              "Centralized log collection from firewall, endpoints and servers",
              "Proactive alerting on relevant security events",
              "Incident response plan with roles and the DNSC notification flow",
              "Alert triage, so the team is not drowned in noise"
            ]
          },
          {
            ic: "security",
            h: "Audit, hardening and vulnerability management",
            p: ["We close the gaps before attackers find them, through a continuous cycle of assessment and remediation, aligned with NIS2 Article 21."],
            list: [
              "Periodic vulnerability scans, internal and external",
              "Hardening to CIS/BSI standards, applied through policy",
              "Patch management with deadlines (e.g. critical vulnerabilities within 14 days)",
              "Remediation prioritized by CVSS and real exposure",
              "Compliance documentation directly useful at audit"
            ]
          }
        ]
      },
      closingTitle: "Secure your business before it's too late",
      closingText: "We'll give you a security audit and a clear proposal, with a fixed cost. The first assessment is free.",
      closingCta: "Request an assessment"
    }
  },

  backup: {
    ro: {
      metaTitle: "Soluții Backup & Disaster Recovery | Backup Imutabil",
      metaDesc: "Soluții de backup pentru companii: backup imutabil anti-ransomware, disaster recovery și backup Microsoft 365. Partener Veeam. Protejați-vă datele.",
      eyebrow: "Backup & continuitate",
      h1: "Soluții de backup și disaster recovery",
      lead: "O soluție de backup corectă e ultima linie de apărare împotriva ransomware-ului și a pierderii de date. Implementăm backup imutabil, backup Microsoft 365 și planuri de disaster recovery testate, cu obiective clare de recuperare. Partener Veeam.",
      ctaPrimary: "Solicitați o evaluare",
      ctaGhost: "Discutați cu un specialist",
      introTitle: "Ce înseamnă backup cu NCS",
      introText: "Un backup nu e cu adevărat backup până nu l-ai testat. Proiectăm soluția în jurul datelor dumneavoastră critice și al obiectivelor de recuperare (RPO/RTO), cu copii imutabile, local și în cloud, și verificăm periodic că restaurarea chiar funcționează.",
      includesTitle: "Ce acoperim",
      includesLead: "Backup complet, de la stații și servere până la Microsoft 365.",
      includes: [
        { ic: "lock", t: "Backup imutabil (WORM)", d: "Copii care nu pot fi șterse sau modificate — nici de un atacator cu drepturi de administrator. Apărarea decisivă anti-ransomware." },
        { ic: "cloud", t: "Backup Microsoft 365", d: "Protecție pentru Exchange, SharePoint, OneDrive și Teams. Microsoft vă ține datele, dar nu le face backup pe termen lung — e responsabilitatea dumneavoastră." },
        { ic: "continuity", t: "Disaster recovery (RPO/RTO)", d: "Plan de recuperare cu obiective clare de timp și de date, ca să reveniți rapid după un incident major." },
        { ic: "server", t: "Backup local & cloud", d: "Copii pe NAS imutabil local plus în cloud, după regula 3-2-1, ca să fiți acoperiți și la dezastru fizic — incendiu, furt, defecțiune." },
        { ic: "check", t: "Testare & verificare restore", d: "Un backup netestat nu e un backup. Verificăm periodic că restaurarea funcționează, nu doar că job-ul rulează." },
        { ic: "shield", t: "Protecție anti-ransomware", d: "Backup izolat de rețea, versionare și alerte, ca un atac să nu vă cripteze inclusiv copiile de siguranță." }
      ],
      processTitle: "Cum lucrăm",
      processLead: "De la ce date sunt critice la un backup testat și monitorizat.",
      process: [
        { t: "1. Audit date & obiective", d: "Identificăm datele critice și stabilim RPO/RTO: cât vă permiteți să pierdeți și cât de repede trebuie să reveniți." },
        { t: "2. Proiectarea soluției", d: "Alegem tehnologia și arhitectura — imutabil, local plus cloud, 3-2-1 — potrivite datelor și bugetului dumneavoastră." },
        { t: "3. Implementare & prima copie", d: "Configurăm backup-ul, criptarea și retenția, și validăm prima copie completă." },
        { t: "4. Testare & monitorizare", d: "Monitorizăm job-urile, alertăm la eșec și testăm periodic restaurarea, cu rapoarte lunare." }
      ],
      slaTitle: "Obiective de recuperare (RPO / RTO)",
      sla: [
        { t: "RPO scurt", d: "pierdere minimă de date între copii" },
        { t: "RTO rapid", d: "repunere în funcțiune în ore, nu zile" },
        { t: "Retenție flexibilă", d: "zile, luni sau ani, după cerințe și reglementări" }
      ],
      whyTitle: "De ce NCS pentru backup",
      why: [
        { t: "Imutabil anti-ransomware", d: "Copiile nu pot fi șterse de un atacator — exact ce lipsește în majoritatea firmelor lovite de ransomware." },
        { t: "Partener Veeam", d: "Tehnologii de top pentru backup și replicare, inclusiv Veeam, nu soluții improvizate." },
        { t: "Testat, nu doar configurat", d: "Verificăm periodic că restaurarea funcționează — altfel aflați că backup-ul e inutil exact când aveți nevoie de el." },
        { t: "NIS2 & continuitate", d: "Backup și disaster recovery sunt cerințe directe NIS2 Art. 21 pentru continuitatea activității." }
      ],
      faqTitle: "Întrebări frecvente",
      faq: [
        { q: "Cât costă o soluție de backup?", a: "Depinde de volumul de date, de obiectivele de recuperare (RPO/RTO) și de retenția dorită. După o scurtă evaluare primiți o propunere clară, cu cost fix. Prima consultație este gratuită." },
        { q: "Ce înseamnă backup imutabil?", a: "Un backup imutabil (WORM — write once, read many) nu poate fi modificat sau șters pe perioada de retenție, nici de un administrator, nici de un atacator cu drepturi de admin. E apărarea decisivă împotriva ransomware-ului, care de obicei șterge întâi copiile de siguranță." },
        { q: "De ce am nevoie de backup pentru Microsoft 365? Nu face Microsoft?", a: "Microsoft garantează disponibilitatea serviciului, nu recuperarea datelor dumneavoastră pe termen lung. Coșul de reciclare M365 păstrează datele doar 30–93 de zile. Pentru ștergeri accidentale, atacuri sau retenție mai lungă, aveți nevoie de un backup M365 separat." },
        { q: "Cât durează restaurarea datelor după un incident?", a: "Depinde de volum și de obiectivul de recuperare (RTO) agreat. Proiectăm soluția exact în jurul acestui obiectiv și o testăm, ca restaurarea să dureze ore, nu zile." },
        { q: "Ce este regula 3-2-1?", a: "Trei copii ale datelor, pe două tipuri de suport diferite, dintre care una în altă locație (off-site). E standardul minim pentru a fi protejat și la dezastru fizic, nu doar la o ștergere accidentală." }
      ],
      tech: {
        title: "Detalii tehnice: cum construim backup-ul",
        lead: "O soluție de backup corectă înseamnă arhitectură, imutabilitate și testare. Mai jos, ce implementăm concret.",
        blocks: [
          {
            ic: "lock",
            h: "Backup imutabil (WORM)",
            p: ["Copia imutabilă nu poate fi ștearsă sau criptată pe perioada de retenție — nici de un cont de administrator compromis. E apărarea decisivă, pentru că ransomware-ul șterge de obicei întâi copiile de siguranță."],
            list: [
              "Repository Veeam hardened pe Linux, cu imutabilitate la nivel de sistem de fișiere",
              "Stocare obiect cu Object Lock (S3 sau compatibil) pentru copia din cloud",
              "Retention lock configurat pe perioada cerută de reglementări",
              "Versionare, ca o criptare să nu suprascrie copiile bune"
            ]
          },
          {
            ic: "server",
            h: "Regula 3-2-1: local și cloud",
            p: ["Trei copii, pe două tipuri de suport, una off-site. Combinăm un NAS imutabil local pentru restaurare rapidă cu o copie în cloud pentru dezastru fizic — incendiu, furt, defecțiune."],
            list: [
              "Copie locală pe NAS/repository imutabil, pentru RTO scurt",
              "Copie în cloud (off-site), criptată, pentru rezistență la dezastru",
              "Criptare AES-256 la repaus și în tranzit",
              "Ferestre de backup optimizate, ca să nu afecteze producția"
            ]
          },
          {
            ic: "cloud",
            h: "Backup Microsoft 365",
            p: ["Microsoft garantează disponibilitatea serviciului, nu recuperarea datelor dumneavoastră pe termen lung — coșul de reciclare ține doar 30–93 de zile. Acoperim golul cu un backup M365 dedicat."],
            list: [
              "Exchange Online, SharePoint, OneDrive și Teams",
              "Restaurare punctuală (point-in-time) și la nivel de element",
              "Retenție lungă, dincolo de limitele native M365",
              "Copie stocată separat de tenant, în repository controlat de dumneavoastră"
            ]
          },
          {
            ic: "continuity",
            h: "Disaster recovery (RPO/RTO)",
            p: ["Proiectăm recuperarea în jurul a două obiective: cât vă permiteți să pierdeți (RPO) și cât de repede trebuie să reveniți (RTO). Apoi alegem tehnologia care le atinge."],
            list: [
              "Replicare de mașini virtuale pentru repunere rapidă în funcțiune",
              "Instant recovery — pornirea VM-ului direct din backup",
              "Runbook de recuperare documentat, cu pași și responsabili",
              "Obiective RPO/RTO agreate și verificate, nu doar promise"
            ]
          },
          {
            ic: "check",
            h: "Testare și verificare restore",
            p: ["Un backup netestat nu e un backup. Verificăm periodic că restaurarea chiar funcționează, nu doar că job-ul rulează fără eroare."],
            list: [
              "Teste de restaurare programate, cu validare automată a copiilor",
              "Verificarea integrității datelor din backup",
              "Rapoarte lunare cu starea job-urilor și a testelor",
              "Alertare imediată la eșecul unui job"
            ]
          },
          {
            ic: "shield",
            h: "Izolare și securitatea backup-ului",
            p: ["Backup-ul în sine este o țintă. Îl izolăm și îl securizăm, ca un atac să nu vă cripteze inclusiv copiile de siguranță."],
            list: [
              "Repository izolat de rețeaua de producție",
              "MFA și acces restricționat pe consola de backup",
              "Monitorizarea activității neobișnuite pe repository",
              "Backup și disaster recovery aliniate la NIS2 Art. 21 (continuitate)"
            ]
          }
        ]
      },
      closingTitle: "Nu lăsați datele firmei la mila norocului",
      closingText: "Vă facem o evaluare și o propunere de backup și disaster recovery cu cost fix. Prima consultație este gratuită.",
      closingCta: "Solicitați o evaluare"
    },
    en: {
      metaTitle: "Backup & Disaster Recovery | Immutable Backup – NCS",
      metaDesc: "Backup solutions for companies: immutable anti-ransomware backup, disaster recovery and Microsoft 365 backup. Veeam partner. Protect your data.",
      eyebrow: "Backup & continuity",
      h1: "Backup and disaster recovery solutions",
      lead: "A proper backup is the last line of defense against ransomware and data loss. We implement immutable backup, Microsoft 365 backup and tested disaster recovery plans, with clear recovery objectives. Veeam partner.",
      ctaPrimary: "Request an assessment",
      ctaGhost: "Talk to a specialist",
      introTitle: "What backup with NCS means",
      introText: "A backup isn't really a backup until you've tested it. We design the solution around your critical data and recovery objectives (RPO/RTO), with immutable copies, local and in the cloud, and we regularly verify that restore actually works.",
      includesTitle: "What we cover",
      includesLead: "Full backup, from workstations and servers to Microsoft 365.",
      includes: [
        { ic: "lock", t: "Immutable backup (WORM)", d: "Copies that can't be deleted or changed — not even by an attacker with admin rights. The decisive anti-ransomware defense." },
        { ic: "cloud", t: "Microsoft 365 backup", d: "Protection for Exchange, SharePoint, OneDrive and Teams. Microsoft keeps your data available but doesn't back it up long term — that's your responsibility." },
        { ic: "continuity", t: "Disaster recovery (RPO/RTO)", d: "A recovery plan with clear time and data objectives, so you bounce back fast after a major incident." },
        { ic: "server", t: "Local & cloud backup", d: "Copies on a local immutable NAS plus in the cloud, following the 3-2-1 rule, so you're covered against physical disaster too — fire, theft, failure." },
        { ic: "check", t: "Restore testing & verification", d: "An untested backup isn't a backup. We regularly verify that restore works, not just that the job runs." },
        { ic: "shield", t: "Anti-ransomware protection", d: "Network-isolated backup, versioning and alerts, so an attack can't encrypt your backup copies too." }
      ],
      processTitle: "How we work",
      processLead: "From which data is critical to a tested, monitored backup.",
      process: [
        { t: "1. Data audit & objectives", d: "We identify critical data and set RPO/RTO: how much you can afford to lose and how fast you must recover." },
        { t: "2. Solution design", d: "We pick the technology and architecture — immutable, local plus cloud, 3-2-1 — that fit your data and budget." },
        { t: "3. Implementation & first copy", d: "We configure backup, encryption and retention, and validate the first full copy." },
        { t: "4. Testing & monitoring", d: "We monitor jobs, alert on failures and periodically test restore, with monthly reports." }
      ],
      slaTitle: "Recovery objectives (RPO / RTO)",
      sla: [
        { t: "Short RPO", d: "minimal data loss between copies" },
        { t: "Fast RTO", d: "back up and running in hours, not days" },
        { t: "Flexible retention", d: "days, months or years, per your needs and regulations" }
      ],
      whyTitle: "Why NCS for backup",
      why: [
        { t: "Immutable, anti-ransomware", d: "Copies an attacker can't delete — exactly what's missing in most companies hit by ransomware." },
        { t: "Veeam partner", d: "Top-tier backup and replication technology, including Veeam, not improvised solutions." },
        { t: "Tested, not just configured", d: "We regularly verify that restore works — otherwise you find out the backup is useless right when you need it." },
        { t: "NIS2 & continuity", d: "Backup and disaster recovery are direct NIS2 Article 21 requirements for business continuity." }
      ],
      faqTitle: "Frequently asked questions",
      faq: [
        { q: "How much does a backup solution cost?", a: "It depends on data volume, recovery objectives (RPO/RTO) and the retention you want. After a short assessment you get a clear proposal with a fixed cost. The first consultation is free." },
        { q: "What does immutable backup mean?", a: "An immutable backup (WORM — write once, read many) can't be changed or deleted during the retention period, not by an administrator and not by an attacker with admin rights. It's the decisive defense against ransomware, which usually deletes backups first." },
        { q: "Why do I need backup for Microsoft 365? Doesn't Microsoft do it?", a: "Microsoft guarantees service availability, not long-term recovery of your data. The M365 recycle bin only keeps data for 30–93 days. For accidental deletion, attacks or longer retention, you need a separate M365 backup." },
        { q: "How long does it take to restore data after an incident?", a: "It depends on volume and the agreed recovery objective (RTO). We design the solution around that objective and test it, so restore takes hours, not days." },
        { q: "What is the 3-2-1 rule?", a: "Three copies of your data, on two different media types, one of them off-site. It's the minimum standard to be protected against physical disaster, not just accidental deletion." }
      ],
      tech: {
        title: "Technical detail: how we build the backup",
        lead: "A proper backup solution means architecture, immutability and testing. Here is what we implement concretely.",
        blocks: [
          {
            ic: "lock",
            h: "Immutable backup (WORM)",
            p: ["An immutable copy cannot be deleted or encrypted during the retention period — not even by a compromised admin account. It is the decisive defense, because ransomware usually deletes the backups first."],
            list: [
              "Hardened Veeam repository on Linux, with filesystem-level immutability",
              "Object storage with Object Lock (S3 or compatible) for the cloud copy",
              "Retention lock set for the period your regulations require",
              "Versioning, so an encryption event cannot overwrite the good copies"
            ]
          },
          {
            ic: "server",
            h: "The 3-2-1 rule: local and cloud",
            p: ["Three copies, on two media types, one off-site. We combine a local immutable NAS for fast restore with a cloud copy for physical disaster — fire, theft, failure."],
            list: [
              "Local copy on an immutable NAS/repository, for short RTO",
              "Encrypted cloud copy (off-site) for disaster resilience",
              "AES-256 encryption at rest and in transit",
              "Optimized backup windows, so production is not affected"
            ]
          },
          {
            ic: "cloud",
            h: "Microsoft 365 backup",
            p: ["Microsoft guarantees service availability, not long-term recovery of your data — the recycle bin keeps it for only 30–93 days. We cover the gap with a dedicated M365 backup."],
            list: [
              "Exchange Online, SharePoint, OneDrive and Teams",
              "Point-in-time and item-level restore",
              "Long retention, beyond native M365 limits",
              "A copy stored separately from the tenant, in a repository you control"
            ]
          },
          {
            ic: "continuity",
            h: "Disaster recovery (RPO/RTO)",
            p: ["We design recovery around two objectives: how much you can afford to lose (RPO) and how fast you must recover (RTO). Then we pick the technology that meets them."],
            list: [
              "Virtual machine replication for fast return to service",
              "Instant recovery — booting the VM straight from backup",
              "A documented recovery runbook, with steps and owners",
              "RPO/RTO objectives agreed and verified, not just promised"
            ]
          },
          {
            ic: "check",
            h: "Restore testing and verification",
            p: ["An untested backup is not a backup. We regularly verify that restore actually works, not just that the job runs without error."],
            list: [
              "Scheduled restore tests, with automatic verification of copies",
              "Integrity checking of the data in the backup",
              "Monthly reports on job and test status",
              "Immediate alerting on a failed job"
            ]
          },
          {
            ic: "shield",
            h: "Isolation and backup security",
            p: ["The backup itself is a target. We isolate and secure it, so an attack cannot encrypt your backup copies too."],
            list: [
              "Repository isolated from the production network",
              "MFA and restricted access on the backup console",
              "Monitoring of unusual activity on the repository",
              "Backup and disaster recovery aligned with NIS2 Article 21 (continuity)"
            ]
          }
        ]
      },
      closingTitle: "Don't leave your company's data to luck",
      closingText: "We'll give you an assessment and a backup and disaster recovery proposal with a fixed cost. The first consultation is free.",
      closingCta: "Request an assessment"
    }
  }
};
