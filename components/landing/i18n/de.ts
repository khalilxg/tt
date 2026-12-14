// Deutsch. Gleiche Struktur wie fr.ts.
import type { Dict } from "./fr"

const de: Dict = {
  langName: "Deutsch",

  common: {
    tagline: "Digitale Transformation",
    locations: "Tunesien · International",
    nav: ["KI & Daten", "Private Cloud", "Web & Cloud", "Fallstudien", "Blog"],
    home: "Start",
    consultation: "Beratung",
    menu: "Menü",
    close: "Schließen",
    language: "Sprache",
    writeUs: "Schreiben Sie uns:",
    ctaConsult: "Beratung anfragen",
    ctaWrite: "E-Mail senden",
    learnMore: "Mehr erfahren",
    thanks: "Sprechen wir über Ihre digitale Transformation.",
    footerWords: [
      ["cloud", "private cloud", "sichere private cloud", "private cloud", "cloud"],
      ["ki", "ki & daten", "machine learning", "computer vision", "ki & daten", "ki"],
      ["web", "web & cloud", "individuelle apps", "cloud-architektur", "performance"],
      ["auto", "automatisierung", "rpa & workflows", "bi & analytics", "prognosen"],
    ],
  },

  home: {
    heroLines: ["AIBC®", "Digital"],
    description:
      "AIBC begleitet Ihre digitale Transformation: Private Cloud, KI & Daten, Weblösungen und Automatisierung. Sicher, maßgeschneidert und für Ihre Teams verständlich.",
    ctaCases: "Fallstudien ansehen",
    rail: "Digitale Transformation",
    services: [
      { title: "KI & Daten", description: "Fortgeschrittene Analysen und intelligente Automatisierung für schnelle Entscheidungen." },
      { title: "Private Cloud", description: "Sicheres Hosting mit voller Vertraulichkeit und Kontrolle." },
      { title: "Web- & Cloud-Lösungen", description: "Maßgeschneiderte, skalierbare und leistungsstarke Plattformen." },
      { title: "Digitale Beratung", description: "Ihre Ziele mit den passenden Technologien in Einklang bringen." },
      { title: "Automatisierung", description: "Automatisierte Workflows für mehr Produktivität." },
      { title: "Strategische Analyse", description: "Data Analytics, BI und Prognosen auf Basis Ihrer Geschäftsdaten." },
    ],
    bigText:
      "Ein Technologiepartner, der auch nach dem Go-live Verantwortung übernimmt. Sicher, maßgeschneidert und auf Ihre Teams ausgerichtet.",
    smallText:
      "Ein digitales Projekt ist mehr als ausgelieferter Code. Es muss zu Ihren Abläufen passen und die verarbeiteten Daten schützen.",
    cascade: [
      ["AIBC®", "Digital"],
      ["Nachhaltig", "investieren"],
      ["Digitale", "Bildung"],
      ["Strategische", "Märkte"],
      ["Digitale", "Wirtschaft"],
      ["Partner des", "Vertrauens"],
      ["Langfristige", "Vision"],
      ["AIBC®", "Digital"],
    ],
    expertise: {
      heading: ["Unsere", "Expertise"],
      left: "Sicher",
      right: "Maßgeschneidert",
      cloud: {
        title: "Private Cloud",
        description: "Lokale Infrastruktur, verstärkte Sicherheit und volle Compliance. Ihre Daten bleiben unter Ihrer Kontrolle.",
      },
      ai: {
        title: "KI & Daten",
        description: "Machine Learning, Computer Vision und intelligente Chatbots, verbunden mit Ihren echten Daten.",
      },
      automation: {
        title: "Automatisierung",
        description: "RPA, Workflows und BI, um Zeit zu sparen, Fehler zu reduzieren und Abläufe laufend zu überwachen.",
      },
    },
    method: {
      heading: "Methode",
      description:
        "Jedes Projekt richtet sich nach Ihren tatsächlichen Prioritäten: Ziele, Verantwortlichkeiten und Abnahmekriterien werden gemeinsam festgelegt.",
      linkConsult: "Beratung",
      linkCases: "Fallstudien",
      items: [
        { title: "Technologie-Audit", description: "Ein klares Bild Ihrer Systeme, Ihrer Daten und Ihrer geschäftlichen Prioritäten." },
        { title: "Maßgeschneiderte Architektur", description: "Lösungen, die auf Ihre tatsächliche Nutzung zugeschnitten sind, nicht mehr und nicht weniger." },
        { title: "Sicherheit & Compliance", description: "Vertraulichkeit, Datenresidenz und Zugriffskontrolle von Anfang an." },
        { title: "Regelmäßige Demos", description: "Sichtbare Lieferungen, um früh zu entscheiden und Überraschungen zu vermeiden." },
        { title: "Schrittweise Einführung", description: "Ein stufenweiser Übergang der wichtigsten Dienste ohne Betriebsunterbrechung." },
        { title: "Iterationen", description: "Kurze Abstimmungsschleifen zwischen Fachbereich und IT." },
        { title: "Dokumentierte Übergabe", description: "Ihre Teams behalten nach dem Go-live die Kontrolle über die Lösung." },
      ],
    },
    sectors: {
      title: "Branchen",
      description: "Konkrete technologische Herausforderungen in anspruchsvollen Branchen.",
      items: [
        { title: "Finanzdienstleistungen", description: "Vertraulichkeit · Nachvollziehbarkeit" },
        { title: "Gesundheitswesen", description: "Geschützte sensible Daten" },
        { title: "E-Commerce", description: "Betrieb · Lager · Nachfrage" },
        { title: "Industrie", description: "Automatisierung · Überwachung" },
        { title: "Handel", description: "Maßgeschneiderte Verwaltungstools" },
        { title: "Dienstleistungen", description: "Private Cloud · Kontinuität" },
        { title: "KI & Daten", description: "Unsere Lösungen für künstliche Intelligenz" },
        { title: "Beratung", description: "Über Ihr Projekt sprechen" },
        { title: "Blog", description: "Artikel und Orientierung" },
      ],
    },
  },

  ai: {
    thanks: "Einen Anwendungsfall im Kopf? Sprechen wir darüber.",
    heroLines: ["KI &", "Daten"],
    eyebrow: "KI- & Datenlösungen",
    lead: "Künstliche Intelligenz im Dienst Ihrer Leistung",
    description:
      "AIBC setzt KI-Lösungen durchgängig um, von der Strategie bis zur Implementierung, um Ihre Prozesse zu automatisieren und Ihre Werte zu schützen.",
    ctaStart: "Projekt starten",
    ctaSolutions: "Unsere Lösungen",
    rail: "Künstliche Intelligenz",
    solutions: [
      {
        title: "Intelligente Überwachung mit Computer Vision",
        label: "Computer Vision",
        description: "Moderne Überwachungssysteme, die Deep Learning für die Erkennung in Echtzeit nutzen.",
        features: ["Erkennung von Perimeter-Eindringlingen", "Sichere Gesichtserkennung", "Verhaltensanalyse", "Automatische Echtzeit-Alarme"],
      },
      {
        title: "Chatbots der neuen Generation",
        label: "Konversationsagenten",
        description: "Intelligente Konversationsagenten für Kundensupport und operative Überwachung.",
        features: ["Mehrsprachiger Support rund um die Uhr", "CRM- & ERP-Integration", "Kontinuierliches Lernen"],
      },
      {
        title: "Predictive Analytics & strategische Daten",
        label: "Daten & Prognosen",
        description: "Machen Sie aus Rohdaten umsetzbare Erkenntnisse und bleiben Sie dem Wettbewerb voraus.",
        features: ["Absatzprognosen", "Bestandsoptimierung", "Erweiterte Kundensegmentierung", "Vorausschauende Wartung"],
      },
    ],
    approach: {
      heading: ["Unser", "Ansatz"],
      left: "End-to-End",
      right: "Methodik",
      label: "End-to-End",
      title: "Eine stringente Methodik für den Erfolg Ihrer KI-Transformation.",
      steps: [
        { title: "Audit & Strategie", text: "Bewertung Ihrer Daten und Festlegung der Geschäftsziele." },
        { title: "POC & Design", text: "Erstellung eines Proof of Concept und Entwurf der Architektur." },
        { title: "Entwicklung", text: "Training der Modelle und Software-Integration." },
        { title: "Bereitstellung", text: "Sichere Inbetriebnahme und laufende Wartung." },
      ],
    },
    usage: {
      label: "Für den echten Einsatz entwickelt",
      title: "Ein klarer Anwendungsfall, bevor ein Modell gewählt wird",
      paragraphs: [
        "Wir beginnen mit einer konkreten Aufgabe: eine Information finden, eine Anfrage einordnen, ein Ereignis erkennen oder eine Veränderung vorhersehen. Anschließend prüfen wir Qualität und Verfügbarkeit der Daten, die nötigen Integrationen und das von Ihren Teams erwartete Maß an Kontrolle.",
        "So vermeiden wir überdimensionierte Projekte oder Werkzeuge, die den Anforderungen vor Ort nicht gerecht werden. Ein begrenzter Prototyp testet Nutzen, Genauigkeit und Fehlerfälle vor jeder breiten Einführung.",
      ],
      imageAlt: "Bildschirm mit Entwicklung und Datenanalyse",
      caption: "Nützliche KI fügt sich in bestehende Arbeit ein und wird dauerhaft bewertet.",
    },
    trust: {
      label: "Vertrauen und Kontrolle",
      title: "KI muss erklärbar, kontrollierbar und nützlich bleiben",
      paragraphs: [
        "Sensible Daten, unsichere Antworten und mögliche Fehler müssen schon im Entwurf berücksichtigt werden. Gemeinsam legen wir die Grenzen des Systems und die dem Risiko angemessene menschliche Prüfung fest.",
      ],
      steps: [
        { title: "Kontrollierte Daten", text: "Klären, welche Daten genutzt werden dürfen, wo sie gehostet werden, wer Zugriff hat und wie lange sie gespeichert bleiben." },
        { title: "Überprüfbare Antworten", text: "Referenzquellen, repräsentative Tests und Eskalationswege einrichten, wenn das System unsicher ist." },
        { title: "Begleitung nach dem Start", text: "Die Qualität über die Zeit beobachten, Rückmeldungen sammeln und das System neu bewerten, wenn sich Daten oder Bedarf ändern." },
      ],
    },
  },

  cloud: {
    thanks: "Bereit, Ihre Infrastruktur abzusichern?",
    heroLines: ["Private", "Cloud"],
    eyebrow: "Sicherheit & Leistung",
    lead: "Private Cloud & sichere Infrastruktur",
    description:
      "Gewinnen Sie mit unserer lokalen privaten Infrastruktur die Kontrolle über Ihre Daten zurück oder sichern Sie Ihre bestehende Cloud-Umgebung mit unserer Expertise ab.",
    ctaExpert: "Cloud-Experten fragen",
    ctaApproach: "Unseren Ansatz entdecken",
    rail: "Datensouveränität",
    why: {
      label: "Warum AIBC",
      title: "Warum die Private Cloud von AIBC?",
      paragraph: "Anders als Public-Cloud-Angebote bietet Ihnen unsere Private Cloud vollständige Isolation und eine dedizierte Infrastruktur.",
      items: [
        { title: "Lokales Hosting", description: "Ihre Daten verlassen nie das Land, für Souveränität und Compliance." },
        { title: "Vollständige Isolation", description: "Dedizierte Ressourcen, keine Leistungseinbußen durch „laute Nachbarn“." },
        { title: "Sicherheit auf Bankenniveau", description: "Ende-zu-Ende-Verschlüsselung und Überwachung rund um die Uhr durch unsere SOC-Experten." },
      ],
    },
    public: {
      heading: ["Public", "Cloud"],
      left: "AWS · Azure",
      right: "Google Cloud",
      label: "Absicherung der Public Cloud",
      title: "Sie nutzen bereits AWS, Azure oder Google Cloud? Wir helfen Ihnen, sie undurchdringlich zu machen.",
      items: [
        "Cloud-Sicherheitsaudit",
        "Identitätsmanagement (IAM)",
        "DSGVO- & lokale Compliance",
        "Schwachstellenmanagement",
        "Erweiterte Firewall & WAF",
        "Backup & Disaster Recovery",
      ],
    },
    continuity: {
      label: "Geschäftskontinuität",
      title: "Eine Infrastruktur für das Unerwartete, nicht nur für den Starttag",
      paragraphs: [
        "Verfügbarkeit hängt ebenso von Vorbereitung wie von Technologie ab. Wir helfen Ihnen, prioritäre Dienste, Abhängigkeiten, Wiederanlaufziele und Zuständigkeiten im Störfall zu klären. Backups müssen geschützt, getestet und mit einem Verfahren verbunden sein, das Ihre Teams tatsächlich anwenden können.",
        "Je nach Kontext umfasst der Plan eine schrittweise Migration, einen vorübergehenden Parallelbetrieb mit dem Bestehenden, Wiederherstellungstests und eine passende Überwachung. Der Umfang wird vor Beginn dokumentiert, um Unterbrechungen und unerwartete Kosten zu reduzieren.",
      ],
      imageAlt: "IT-Infrastruktur und Netzwerkausrüstung",
      caption: "Hosting-Entscheidungen, abgestimmt auf Ihre Daten, Ihre Risiken und Ihre Anforderungen.",
    },
    framework: {
      sticky: "Sicherheit",
      stickyDescription: "Ein klarer Entscheidungsrahmen, gemeinsam mit Ihrem Team erarbeitet.",
      label: "Ein klarer Entscheidungsrahmen",
      title: "Was wir mit Ihrem Team festlegen",
      paragraph:
        "Das richtige Modell ist nicht unbedingt „alles privat“ oder „alles öffentlich“. Wir vergleichen betriebliche, regulatorische und finanzielle Rahmenbedingungen, definieren eine zu Ihrer Realität passende Architektur und planen den Übergang in kontrolliertem Tempo.",
      steps: [
        { title: "Architektur und Kosten", text: "Lasten, Abhängigkeiten und Kapazitätsbedarf verstehen, bevor Komponenten gewählt werden." },
        { title: "Zugriff und Schutz", text: "Identitäten, Berechtigungen, Verschlüsselung, Protokollierung und Prüfverfahren festlegen." },
        { title: "Betrieb und Reversibilität", text: "Festlegen, wer überwacht, wer eingreift, wie Daten wiederhergestellt werden und wie sich das System weiterentwickeln kann." },
      ],
      cta: "Kostenlose Beratung anfragen",
    },
  },

  web: {
    thanks: "Sprechen Sie noch heute mit einem Experten.",
    heroLines: ["Web &", "Cloud"],
    eyebrow: "Maßgeschneidert",
    lead: "Maßgeschneiderte Web- & Cloud-Lösungen",
    description:
      "Konzeption und Umsetzung leistungsstarker, barrierearmer und skalierbarer Plattformen, die Ihr Geschäft voranbringen.",
    ctaStart: "Projekt starten",
    ctaExpertise: "Unsere Kompetenzbereiche",
    rail: "Leistung & Wirkung",
    impact: {
      label: "Leistung & Wirkung",
      title: "Unsere Lösungen sehen nicht nur gut aus, sie sind auf Leistung gebaut.",
      paragraphs: [
        "Wir verfolgen klare Kennzahlen, damit Ihre Investition echten Mehrwert schafft.",
        "Gemeinsam festgelegte Kriterien: Bearbeitungszeit, Datenqualität, Akzeptanz oder weniger Routineaufgaben.",
      ],
      items: [
        { title: "Geschäftsziel", description: "Welches Ergebnis soll sich für Ihre Teams oder Kunden ändern?" },
        { title: "Echte Nutzung", description: "Wer nutzt das Tool, auf welchem Gerät und in welchem Kontext?" },
        { title: "Abnahmekriterien", description: "Wie prüfen wir gemeinsam, dass die Lösung den Bedarf erfüllt?" },
        { title: "Wie es weitergeht", description: "Wer wartet die Lösung und wie kann sie sich weiterentwickeln?" },
      ],
      imageAlt: "Entwicklungsteam arbeitet an einer Anwendung",
    },
    expertise: {
      heading: ["Unsere", "Bereiche"],
      left: "Web · Mobile",
      right: "Business-Software",
      steps: [
        { title: "Webentwicklung", text: "Unternehmensseiten, E-Commerce und komplexe Webanwendungen (React, Next.js, Node.js)." },
        { title: "Mobile Apps", text: "Native und hybride Lösungen für iOS und Android (React Native, Flutter)." },
        { title: "Business-Software", text: "Individuelle ERP-, CRM- und Fachanwendungen zur Automatisierung Ihrer Workflows." },
      ],
    },
    durable: {
      label: "Auf Dauer gebaut",
      title: "Die Details, die nach der Auslieferung den Unterschied machen",
      paragraph:
        "Ein Fachwerkzeug muss mit Ihren bestehenden Daten und Systemen funktionieren und einfach weiterzuentwickeln bleiben. Wir machen Architekturentscheidungen und Abhängigkeiten sichtbar, bevor sie zu Einschränkungen für Ihre Teams werden.",
      steps: [
        { title: "Integrationen", text: "Kontrollierte Schnittstellen zu Ihren Tools, APIs und Datenquellen." },
        { title: "Sicherheit", text: "Rollenbasierter Zugriff, Datenschutz und dokumentierte Entscheidungen." },
        { title: "Nutzererlebnis", text: "Abläufe, die zu Praxis, Geräten und Barrierefreiheit passen." },
        { title: "Wartbarkeit", text: "Dokumentation, Tests und Wissenstransfer für die Zukunft." },
      ],
    },
    process: {
      sticky: "Prozess",
      stickyDescription: "Wie kommen Sie zu Ihrer Lösung? Vier Schritte, vom ersten Gespräch bis zum Support.",
      steps: [
        { title: "Erstberatung", text: "Wir besprechen Ihren Bedarf, Ihre Herausforderungen und Ihre Geschäftsziele." },
        { title: "Angebot & Kostenvoranschlag", text: "Ein detailliertes Angebot mit Architektur, Budget und vorläufigem Zeitplan." },
        { title: "Agiler Entwicklungszyklus", text: "Iterative Entwicklung mit regelmäßigen Demos und Kundenfeedback." },
        { title: "Go-live & Support", text: "Inbetriebnahme, Schulung der Teams und laufender technischer Support." },
      ],
      cta: "Jetzt mit einem Experten sprechen",
    },
  },

  cases: {
    thanks: "Ein ähnliches Projekt? Sprechen wir darüber.",
    heroLines: ["Fall-", "studien"],
    eyebrow: "Beispielszenarien",
    lead: "Transformationsszenarien",
    description:
      "Diese Beispielszenarien zeigen häufige Herausforderungen der digitalen Transformation. Sie sind keine Kundenreferenzen und keine gemessenen Ergebnisse: Jedes Mandat wird nach seinem eigenen Kontext, seinen Rahmenbedingungen und Erfolgskriterien zugeschnitten.",
    cta: "Über Ihr Projekt sprechen",
    rail: "Transformationsszenarien",
    challenge: "Die Herausforderung",
    target: "Ein Arbeitsziel",
    ctaSimilar: "Ähnliche Ergebnisse erzielen",
    studies: [
      {
        title: "Eine Cloud-Migration für Finanzdienstleister vorbereiten",
        client: "Beispielszenario: Finanzdienstleistungen",
        challenge:
          "Altanwendungen und sensible Daten machen Entscheidungen zu Hosting, Wiederherstellung und Zugriffskontrolle besonders wichtig.",
        result:
          "Eine Zielarchitektur definieren, Abhängigkeiten dokumentieren und Validierungskennzahlen vereinbaren, bevor die Migration geplant wird.",
        tags: ["Private Cloud", "Finanzen", "Souveränität"],
      },
      {
        title: "Computer Vision an einem Industriestandort erproben",
        client: "Beispielszenario: Industriestandort",
        challenge:
          "Teams müssen auf großen Flächen relevante Ereignisse erkennen, ohne von unwichtigen Alarmen überflutet zu werden.",
        result:
          "Aufnahmebedingungen prüfen, repräsentative Ereignisse testen und die menschliche Bearbeitung der Alarme festlegen, bevor breiter ausgerollt wird.",
        tags: ["KI", "Computer Vision", "Sicherheit"],
      },
      {
        title: "Mehr Transparenz in der Lieferkette",
        client: "Beispielszenario: Distribution",
        challenge: "Manuelle Aktualisierungen, verstreute Tools und Bestandsabweichungen erschweren die Steuerung des Betriebs.",
        result:
          "Informationsflüsse abbilden, wiederkehrende Abläufe automatisieren und die Datenqualität gemeinsam mit den operativen Teams messen.",
        tags: ["Web & Cloud", "Logistik", "Automatisierung"],
      },
    ],
    beyond: {
      label: "Mehr als Technologie",
      title: "Ergebnisse beginnen mit den richtigen Fragen",
      paragraphs: [
        "Eine leistungsfähige Architektur hat nur dann Wert, wenn sie eine klare betriebliche Anforderung erfüllt. Bevor wir eine Lösung empfehlen, verstehen wir die betroffenen Nutzer, die anzubindenden Systeme, die Sicherheitsanforderungen und die Kosten des Status quo.",
        "Um ein ähnliches Projekt zu bewerten, beginnen wir mit einem Klärungsgespräch: Umfang, Abhängigkeiten, Risiken, mögliche Optionen und Erfolgskriterien. Sie erhalten eine strukturiertere Sicht auf die nächsten Entscheidungen, auch wenn das Projekt noch nicht in allen Details feststeht.",
      ],
    },
  },

  blog: {
    thanks: "Eine Frage zu Ihrer Organisation? Schreiben Sie uns.",
    heroLines: ["Blog &", "Insights"],
    eyebrow: "Artikel",
    description: "Expertise, Trends und Erfahrungen zur sicheren digitalen Transformation.",
    ctaRead: "Artikel lesen",
    rail: "Blog & Insights",
    featured: {
      index: "Im Fokus",
      label: "Generative KI · Private Cloud",
      title: "Die Revolution der generativen KI in der Private Cloud",
      text: "Wie man einen generativen Assistenten in einer kontrollierten Umgebung bewertet: Anwendungsfälle, Quellenqualität, Zugriffsrechte, menschliche Prüfung und Kriterien für ein sinnvolles Pilotprojekt.",
      short: "Anwendungsfälle, Quellenqualität, Zugriffsrechte, menschliche Prüfung und Kriterien für ein sinnvolles Pilotprojekt.",
      imageAlt: "Datennetz rund um die Erde",
      cta: "Mit uns darüber sprechen",
    },
    readTime: "Lesezeit",
    posts: [
      {
        title: "Der Einfluss von KI auf die Perimeterüberwachung im Jahr 2025",
        excerpt:
          "Computer Vision kann helfen, ungewöhnliche Ereignisse zu erkennen, doch die Qualität hängt vom Kontext, den Aufnahmebedingungen und dem Umgang mit Alarmen ab. Diese Fragen sollten vor einem Pilotprojekt geklärt sein.",
        date: "15. Mai 2025",
        category: "KI & Sicherheit",
      },
      {
        title: "Warum die Private Cloud für Banken zum Standard wird",
        excerpt:
          "Souveränität, Kontinuität und Zugriffskontrolle sind wichtige Kriterien, reichen allein aber nicht für die Wahl einer Architektur. Dieser Artikel bietet ein Raster zum Vergleich der Optionen.",
        date: "10. Mai 2025",
        category: "Cloud",
      },
      {
        title: "Automatisierung von HR-Prozessen: ein messbarer Produktivitätsgewinn",
        excerpt:
          "HR-Automatisierung funktioniert am besten, wenn sie Routineaufgaben abnimmt, ohne Ausnahmen schwerer handhabbar zu machen. Wir zeigen, wie man einen geeigneten Prozess erkennt und seine Entwicklung misst.",
        date: "2. Mai 2025",
        category: "Automatisierung",
      },
    ],
    decisions: {
      label: "Fundierte Entscheidungen",
      title: "Konkrete Orientierung für Ihre nächsten digitalen Entscheidungen",
      paragraphs: [
        "Unsere Themen behandeln die Fragen, die beim Start oder Ausbau eines Projekts aufkommen: wie man Integrationsrisiken senkt, welche Daten vorzubereiten sind, wie man ein Pilotprojekt definiert und wie der Betrieb im Alltag geplant wird.",
        "Sie haben eine Frage zu Ihrer Organisation? Teilen Sie Ihren Kontext mit unserem Team, um aus einer technologischen Idee realistische nächste Schritte zu machen.",
      ],
      imageAlt: "Fachleute betrachten Informationen auf einem Bildschirm",
      cta: "Ein Thema besprechen",
    },
  },

  contact: {
    thanks: "Wir freuen uns auf Ihre Nachricht.",
    heroLines: ["Kontakt", "aufnehmen"],
    lead: "Planen Sie Ihre digitale Beratung",
    description:
      "Sprechen wir über Ihre KI-, Cloud- oder Automatisierungsprojekte. Unser Team hört zu, um Ihre Rahmenbedingungen zu verstehen, Optionen zu klären und einen sinnvollen ersten Schritt zu finden, ohne Ihnen eine vorgefertigte Lösung aufzuzwingen.",
    ctaForm: "Formular ausfüllen",
    rail: "Digitale Beratung",
    formLabel: "Senden Sie uns eine Nachricht",
    formTitle: "Füllen Sie das Formular aus, wir melden uns bei Ihnen.",
    direct: "Direkter Kontakt",
    emailLabel: "E-Mail",
    hqLabel: "Hauptsitz",
    hq: "Tunis, Tunesien · International",
    imageAlt: "AIBC-Team in einer Besprechung",
    form: {
      name: "Vollständiger Name",
      namePh: "Ihr Name",
      email: "Geschäftliche E-Mail",
      emailPh: "sie@unternehmen.com",
      subject: "Thema",
      subjectPh: "z. B. Private-Cloud-Lösung",
      message: "Ihr Projekt / Ihre Nachricht",
      messagePh: "Beschreiben Sie kurz Ihren Bedarf...",
      submit: "Anfrage senden",
      responseTime: "Wir antworten in der Regel innerhalb von 24 Stunden.",
      defaultSubject: "Beratungsanfrage",
      mailName: "Name",
      mailMessage: "Nachricht",
      doneTitle: "Nachricht bereit!",
      doneText:
        "Ihr E-Mail-Programm wurde mit Ihrer Anfrage geöffnet. Senden Sie sie ab, damit sie uns erreicht. Vielen Dank für Ihre Kontaktaufnahme!",
      again: "Weitere Nachricht senden",
    },
    first: {
      label: "Ein hilfreiches erstes Gespräch",
      title: "Sie brauchen kein vollständiges Lastenheft",
      paragraph:
        "Einige Angaben zu Ihrer Situation genügen, um das Gespräch vorzubereiten. Gemeinsam klären wir das zu lösende Problem, die beteiligten Personen und die zu berücksichtigenden Rahmenbedingungen.",
      steps: [
        { title: "Ihr Kontext", text: "Beschreiben Sie Ihr Geschäft, Ihre Nutzer und die Schwierigkeit, die Sie nach einer Lösung suchen ließ." },
        { title: "Ihre Rahmenbedingungen", text: "Nennen Sie vorhandene Tools, Sicherheitsanforderungen, Fristen oder bekannte Abhängigkeiten." },
        { title: "Der nächste Schritt", text: "Wir ermitteln fehlende Informationen und das passende Format für die Projektklärung." },
      ],
    },
  },
}

export default de
