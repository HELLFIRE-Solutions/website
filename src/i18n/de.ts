/**
 * German copy of the public pages (/de/, /de/communicator), the header, the
 * footer and the chat. Same keys as en.ts (type `Dict`); a missing key fails
 * `astro check` and the build.
 *
 * Tone: formal "Sie", B2B. Product and module names and technical terms stay
 * as they are (Back Office, Stack, MCP, RAG, Outstaffing, ...). The La Machine
 * copy is a faithful translation of the approved English text: no new claims.
 */
import { contact } from '../config/site';
import { laMachine, makerName } from '../config/products';
import type { Dict } from './en';

const productSummary =
  'Ein fertiges System für kleine Gastronomiebetriebe: ein eigener Bestellshop, ein Back Office ' +
  'für Bestellungen, Speisekarte und Preise, ein Küchen-Board und KI-Helfer.';

export const de: Dict = {
  meta: {
    ogLocale: 'de_DE',
    orgSlogan: 'Wir richten in Ihrem Unternehmen eine KI-Abteilung ein.',
    orgDescription:
      'Schnelle, verlässliche Einführung von KI-Agenten für den Mittelstand: einsatzfertige KI-Module und KI-Engineering-Outstaffing.',
  },

  header: {
    products: 'Produkte',
    what: 'Leistungen',
    trust: 'Partner',
    contacts: 'Kontakt',
    message: 'Nachricht',
    back: 'Zur Website',
    language: 'Sprache',
    homeEn: 'Englische Startseite',
    homeDe: 'Deutsche Startseite',
  },

  footer: {
    tagline: 'Schnelle, verlässliche Einführung von KI-Agenten für den Mittelstand.',
    site: 'WEBSITE',
    connect: 'KANÄLE',
    legal: 'RECHTLICHES',
    products: 'Produkte',
    what: 'Leistungen',
    partnership: 'Partnerschaft',
    who: 'Für wen',
    contact: 'Kontakt',
    partners: 'Strategische Partner',
    treasury: 'Treasury',
  },

  chat: {
    name: 'HELLFIRE-AGENT',
    status: 'LANDET IN UNSEREM POSTFACH — EIN MENSCH LIEST ES',
    close: 'Chat schließen',
    placeholder: 'Fragen zu Modulen, Preisen, Zeitplänen …',
    send: 'SENDEN',
    typing: 'SCHREIBT …',
    greeting:
      'Hallo – dieser Chat geht direkt in das Postfach von HELLFIRE. Fragen Sie nach den Modulen, nach Fachkräften auf Vertragsbasis oder danach, wie eine Zusammenarbeit beginnt, und geben Sie Ihre E-Mail-Adresse an, wenn Sie eine schriftliche Antwort wünschen. Jede Nachricht liest ein Mensch; die sofortige Antwort ist nur eine automatische Eingangsbestätigung.',
    offline: `Unser Postfach ist gerade nicht erreichbar – bitte schreiben Sie direkt an ${contact.email}, ein Mensch antwortet Ihnen.`,
  },

  booking: {
    book: 'TERMIN VEREINBAREN',
    bookByEmail: 'TERMIN PER E-MAIL ANFRAGEN',
    mailSubject: 'Terminanfrage',
  },

  home: {
    title: 'HELLFIRE AI Solutions — Einführung von KI-Agenten für den Mittelstand',
    description:
      'Schnelle, verlässliche Einführung von KI-Agenten für den Mittelstand, mit Sitz in Deutschland: einsatzfertige KI-Module, KI-Engineering-Outstaffing und Produktentwicklung.',
    descriptionTwoPaths:
      'Schnelle, verlässliche Einführung von KI-Agenten für den Mittelstand, mit Sitz in Deutschland: einsatzfertige KI-Module und KI-Engineering-Outstaffing.',
    hero: {
      eyebrow: 'KI-INFRASTRUKTUR STATT EXPERIMENTE',
      title: 'Wir richten in Ihrem Unternehmen eine KI-Abteilung ein.',
      lead:
        'Agenten, die E-Mails, Vertrieb und Dokumente übernehmen. Entwickler, die sie einrichten und fest in Ihrem Team bleiben. Mehr Umsatz, weniger Aufwand – und jemand, der für beides geradesteht.',
      twoPathsLink: 'DIE ZWEI WEGE ANSEHEN',
    },
    gap: {
      label: 'DIE LÜCKE',
      withoutTag: 'OHNE UMSETZUNG',
      withoutTitle: '„Wir wollen KI“ bleibt eine Folie.',
      withoutText:
        'Pilotprojekte, die nie live gehen. Spielzeug-SaaS, das ernsthafte Unternehmen ablehnen. Konzernberatung zu Preisen für die Fortune 500. Für den Mittelstand gibt es kein passendes Angebot.',
      withTag: 'MIT HELLFIRE',
      withTitle: 'Ein Agent, der in Ihrem Prozess arbeitet.',
      withText:
        'Der Nutzen beginnt mit dem ersten Tag im Betrieb. Sie bekommen einen verantwortlichen Partner, der für das Ergebnis einsteht – kein Abo. Die Wahl des Modells ist ein Umsetzungsdetail, keine Weltanschauung.',
    },
    what: {
      label: 'LEISTUNGEN',
      twoTitle: 'Zwei Wege der Zusammenarbeit.',
      twoLead:
        'Wir führen einen fertigen KI-Agenten in Ihrem Unternehmen ein – oder holen unsere KI-Entwickler in Ihr Team. Beides lässt sich kombinieren.',
      path1Tag: 'WEG 1',
      path1Title: 'Einsatzfertige KI-Lösungen',
      viewGithub: 'AUF GITHUB ANSEHEN',
      modules: {
        'office-agent': { name: 'Office-Agent', desc: 'E-Mail, Dokumenten-Workflows, interne Wissensdatenbank.' },
        'gtm-agent': { name: 'Sales-/GTM-Agent', desc: 'Lead-Qualifizierung, Outbound, Vertriebsunterstützung.' },
        'rag-01': { name: 'RAG-Kit', desc: 'Suche und Antworten auf Basis der internen Daten Ihres Unternehmens.' },
        'uni-tag': { name: 'Agentic-Web Tag', desc: 'Macht Ihre Website und Ihren Katalog für andere KI-Agenten sichtbar.' },
        'mcp-dev': { name: 'MCP-Server', desc: 'Bindet Ihre Systeme in eine agentische Infrastruktur ein.' },
        'inhouse-llm': { name: 'Inhouse-LLM', desc: 'Ein geschlossenes Modell im eigenen Unternehmen – für sensible Daten.' },
        custom: { name: 'Individuelle Architektur', desc: 'Alles jenseits des Standardkatalogs – nach Auftrag gebaut.' },
      },
      plannedStatus: 'Geplant – noch nicht gebaut',
      nextName: 'In Entwicklung',
      nextText:
        'Neue Module kommen hinzu, sobald sie sich in echten Einsätzen bewährt haben. Sie brauchen etwas, das hier noch fehlt?',
      tellUs: 'Sprechen Sie uns an.',
      path2Tag: 'WEG 2',
      path2Title: 'KI-Engineering-Outstaffing',
      path2Lead:
        'HELLFIRE ist ein eigenes Outstaffing-System für KI-Entwickler, Architekten und Implementierungsspezialisten – jede Fachkraft verifiziert durch öffentlich nachprüfbare Arbeit. Keine Stundenabrechnung, sondern das Format „Teammitglied einstellen“: mit transparentem Vertrag und ohne versteckte Aufschläge. Unser Team bleibt dauerhaft bei Ihnen, in der Form, die passt:',
      path2Cells: [
        { label: '01 — VOR ORT', desc: 'Eine Fachkraft direkt in Ihrem Büro, als Teil Ihres Teams.' },
        { label: '02 — REMOTE', desc: 'Dieselbe Zusammenarbeit ohne geografische Grenzen – im Mindestumfang, in Teilzeit oder in Vollzeit.' },
        { label: '03 — ÜBER UNSEREN KI-AGENTEN', desc: 'Ständige Präsenz über den Agenten, den wir einrichten – und das Team dahinter ist direkt erreichbar.' },
      ],
    },
    trust: {
      label: 'STRATEGISCHE PARTNER',
      title: 'Getragen von mehr als Kapital.',
      text:
        'Wir suchen keine passiven Investoren. Wir suchen strategische Partner, die neben Kapital echte Expertise einbringen – in Engineering, Produkt, KI, Bitcoin, Vertrieb, Recht, Finanzen, Partnerschaften oder Geschäftsentwicklung.',
      note: 'Den vollständigen Ablauf beschreiben wir gesondert – wie die Aufnahme funktioniert und was eine Beteiligung voraussetzt.',
      link: 'SO FUNKTIONIERT DIE PARTNERSCHAFT',
    },
    who: {
      label: 'FÜR WEN',
      title: 'Die erste Welle.',
      segments: {
        retail: {
          name: 'E-Commerce / Handel',
          desc: 'Mittelständische Unternehmen, die KI noch nicht eingeführt haben – und den Druck von Wettbewerbern, die es schon getan haben, bereits spüren.',
        },
        travel: {
          name: 'Reiseveranstalter & Reisebüros',
          desc: 'Kleine und mittlere Agenturen, die einen Buchungsagenten für ihre Kunden brauchen – ohne Drittplattformen.',
        },
        compliance: {
          name: 'Compliance-orientierte Unternehmen',
          desc: 'Wo DSGVO und AI Act keine Kür sind, sondern Voraussetzung für jeden Anbieter.',
        },
      },
      regionEuTitle: 'EUROPA — DE',
      regionEuText: 'Wir arbeiten europaweit, mit Sitz in Deutschland.',
      regionUsTitle: 'USA',
      regionUsText: 'Remote-Projekte ohne geografische Grenzen.',
    },
    contact: {
      label: 'KONTAKT',
      title: 'Hinter dem Ergebnis stehen ein Name und ein Gesicht. Lernen Sie uns kennen.',
      lead:
        'Wenn wir uns bei Ihnen melden, ist schon diese Ansprache ein Beispiel für das, was wir einrichten. Sie sehen es im Einsatz, bevor Sie sich auf irgendetwas festlegen.',
      logoAlt: 'HELLFIRE AI Solutions',
    },
    schema: {
      serviceType: 'Einführung von KI-Agenten',
      catalogName: 'HELLFIRE KI-Module',
    },
  },

  products: {
    section: {
      label: 'PRODUKTE',
      title: 'Was wir bauen.',
      lead:
        'Komplette Systeme, die wir bauen und als Produkte verkaufen. Der Modulkatalog unter ' +
        '„Leistungen“ ist die Ebene darunter: einzelne Agenten und Werkzeuge, die als Bausteine dienen.',
      modulesLink: 'ZU DEN BAUSTEINEN',
    },
    laMachine: {
      tag: 'PRODUKT 01',
      line: 'Web · App · Back Office · KI-Agenten',
      maker: `Ein Produkt von ${makerName}.`,
      summary: productSummary,
      points: [
        {
          label: 'EIGENTUM',
          text: 'Einmal verkauft, als Eigentum des Inhabers. Kein Abo und keine Provision pro Bestellung.',
        },
        { label: 'DATEN', text: 'Die Gästedatenbank bleibt im eigenen Konto des Inhabers.' },
        { label: 'MARKT', text: 'Zuerst Deutschland.' },
      ],
      agentsLabel: 'KI-AGENTEN',
      agents: [
        { name: 'Tagesbriefing', text: 'jeden Morgen ein kurzer Überblick.' },
        { name: 'Monatliche Buchhaltungsübersicht', text: 'aufbereitet für die Steuerberatung.' },
      ],
      stackLabel: 'STACK',
      stack: 'Next.js/React, Postgres auf Supabase, eine Python-Agentenschicht auf Basis von Claude.',
      linkLabel: 'lamachine.dev besuchen',
    },
    description:
      `${productSummary} Einmal verkauft, als Eigentum des Inhabers: kein Abo und keine ` +
      `Provision pro Bestellung. Ein Produkt von ${makerName}.`,
    build: {
      label: 'SO ENTSTEHT EIN PRODUKT',
      steps: [
        {
          num: 'SCHRITT 01',
          name: 'Bausteine',
          text: 'Wir beginnen mit Modulen aus unserem Katalog: einzelnen Agenten und Werkzeugen.',
        },
        {
          num: 'SCHRITT 02',
          name: 'Ein System',
          text: 'Sie werden zu einem System für eine Branche zusammengesetzt und gemeinsam getestet.',
        },
        {
          num: 'SCHRITT 03',
          name: 'Übergabe',
          text: 'Das fertige System wird als Eigentum des Inhabers übergeben.',
        },
      ],
      nextName: 'In Entwicklung',
      nextText: 'Weitere Produkte entstehen aus denselben Bausteinen. Sie denken an eine bestimmte Branche?',
      nextCta: 'Sprechen Sie uns an.',
    },
    path: {
      whatTitle: 'Drei Wege der Zusammenarbeit.',
      whatLead:
        'Wir führen einen fertigen KI-Agenten in Ihrem Unternehmen ein, holen unsere KI-Entwickler ' +
        'in Ihr Team oder bauen aus unseren Modulen ein komplettes Produkt für Ihre Branche. Die Wege lassen sich kombinieren.',
      tag: 'WEG 3',
      title: 'Produktentwicklung',
      lead:
        'Wir fügen unsere bewährten Module zu einem kompletten System für eine Branche zusammen und ' +
        'verkaufen es als Produkt: einmal, als Eigentum des Inhabers. ' +
        `${laMachine.name} ist Produkt 01.`,
      flow: ['Module', 'Ein komplettes System für eine Branche', 'Einmal verkauft, als Eigentum des Inhabers'],
      link: 'ZU UNSEREN PRODUKTEN',
      heroProductsLink: 'ZU UNSEREN PRODUKTEN',
      heroPathsLink: 'DIE DREI WEGE ANSEHEN',
    },
    foodSegment: {
      name: 'Kleine Gastronomiebetriebe',
      desc:
        'Restaurants, Imbisse und Cafés, die statt einer Lieferplattform ihr eigenes Bestellsystem, ' +
        'Back Office und Küchen-Board möchten.',
      link: `ZU ${laMachine.name.toUpperCase()}`,
    },
  },

  communicator: {
    title: 'Communicator — HELLFIRE AI Solutions',
    description: 'Alle Kanäle an einer Wand. Erreichen Sie HELLFIRE AI Solutions per Chat, E-Mail oder GitHub.',
    heading: 'Communicator.',
    eyebrow: 'ALLE KANÄLE — EINE WAND',
    chatName: 'AGENT — HIER SCHREIBEN',
    emailLabel: 'E-MAIL',
    emailSub: 'Antwort innerhalb eines Werktags.',
    callLabel: 'ANRUF',
    nostrLabel: 'NOSTR',
    nostrTitle: 'Unsere Nostr-Seite',
    nostrSub: 'Dezentraler Kanal.',
    blogLabel: 'BLOG',
    blogTitle: 'Unsere Beiträge lesen',
    blogSub: 'Einsätze, technische Notizen, Erfahrungen aus der Praxis.',
    githubLabel: 'GITHUB',
    meetLabel: 'GESPRÄCH',
    meetTitle: 'Termin vereinbaren',
    hudLabel: 'DIESE WEBSITE',
    hudRows: ['REGION — EU-ZENTRAL', 'TRACKING — KEINES', 'SCHRIFTEN — LOKAL EINGEBUNDEN'],
    auditLabel: 'COMPLIANCE — UNSER STAND',
    badges: ['DSGVO VON ANFANG AN', 'KEINE ANALYSE-TOOLS · KEINE COOKIES', 'CHAT IN DER EU GESPEICHERT'],
    badgesMuted: ['EU AI ACT — IN VORBEREITUNG', 'NOCH KEINE ZERTIFIZIERUNG'],
    statusChat: 'CHAT — EIGENES POSTFACH, KEIN KI-MODELL',
    statusTeam: 'TEAM — BERLIN · LA',
    statusResponse: 'ANTWORT < 24 STD.',
  },
};
