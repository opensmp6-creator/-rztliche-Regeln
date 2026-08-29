import { ParagraphSection, SanctionItem, PriorityItem, QuizQuestion } from '../types';

export const PRIORITY_ITEMS: PriorityItem[] = [
  {
    level: 1,
    code: 'PRIO 1 / CODE ROT',
    name: 'Lebensbedrohlicher Notfall',
    color: 'red',
    badgeBg: 'bg-red-500/20 text-red-400 border-red-500/30',
    borderColor: 'border-red-500/40',
    textColor: 'text-red-400',
    description: 'Akute Lebensgefahr, Reanimation, schwere Schuss-/Stichverletzungen mit Kreislaufversagen.',
    examples: 'Herzstillstand, Schuss ins Abdomen mit starkem Blutverlust, multiple Traumata.',
    actionRequired: 'Sofortige Anfahrt unter Sonderrechten (Blaulicht + Horn), höchste Priorität vor allen anderen Einsätzen.'
  },
  {
    level: 2,
    code: 'PRIO 2 / CODE ORANGE',
    name: 'Schwerverletzte Person',
    color: 'amber',
    badgeBg: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    borderColor: 'border-amber-500/40',
    textColor: 'text-amber-400',
    description: 'Schwere Verletzungen, instabiler Zustand, Bewusstlosigkeit ohne akuten Herzstillstand.',
    examples: 'Schwere Knochenbrüche, Kopfverletzungen mit Bewusstlosigkeit, tiefe Schnittwunden.',
    actionRequired: 'Schnellstmögliche Anfahrt, Stabilisierung vor Ort und zügiger Transport.'
  },
  {
    level: 3,
    code: 'PRIO 3 / CODE GELB',
    name: 'Verletzte Person',
    color: 'yellow',
    badgeBg: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    borderColor: 'border-yellow-500/40',
    textColor: 'text-yellow-400',
    description: 'Ansprechbare Patienten mit leichten bis mittelschweren Verletzungen.',
    examples: 'Einfache Frakturen, Prellungen, Schürfwunden, leichtere Unfälle.',
    actionRequired: 'Reguläre Einsatzbearbeitung, angemessene Behandlung vor Ort oder im Krankenhaus.'
  },
  {
    level: 4,
    code: 'PRIO 4 / CODE BLAU/GRÜN',
    name: 'Nicht dringender Einsatz',
    color: 'blue',
    badgeBg: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    borderColor: 'border-blue-500/40',
    textColor: 'text-blue-400',
    description: 'Geplante Krankentransporte, Routinechecks, leichte Beschwerden ohne Akutbedrohung.',
    examples: 'Verbandswechsel, Nachuntersuchungen, geplanter Verlegungstransport.',
    actionRequired: 'Nachrangige Bearbeitung, keine Sonderrechte erforderlich.'
  }
];

export const SANCTIONS_ITEMS: SanctionItem[] = [
  {
    id: 's1',
    infraction: 'Unprofessionelles Verhalten',
    penalty: 'Verwarnung',
    severity: 'warning',
    notes: 'Respektloses Auftreten, unpassende Ausdrucksweise gegenüber Bürgern/Patienten.'
  },
  {
    id: 's2',
    infraction: 'Missbrauch von Fahrzeugen',
    penalty: 'Verwarnung / Rangabzug',
    severity: 'demotion',
    notes: 'Fahrten ohne Berechtigung, Blaulichtmissbrauch oder private Nutzung.'
  },
  {
    id: 's3',
    infraction: 'Missbrauch von Ausrüstung',
    penalty: 'Rangabzug',
    severity: 'demotion',
    notes: 'Zweckentfremdung von medizinischen Geräten oder Verbrauchsgütern.'
  },
  {
    id: 's4',
    infraction: 'Wiederholtes Fail-RP',
    penalty: 'Suspendierung',
    severity: 'suspension',
    notes: 'Unrealistisches Behandeln, Sofortheilungen oder Missachten der RP-Logik.'
  },
  {
    id: 's5',
    infraction: 'Korruption ohne Genehmigung',
    penalty: 'Suspendierung / Kündigung',
    severity: 'termination',
    notes: 'Vorteilsannahme oder Fraktionsbegünstigung ohne offizielle Server-Freigabe.'
  },
  {
    id: 's6',
    infraction: 'Diebstahl',
    penalty: 'Fristlose Kündigung',
    severity: 'instant_termination',
    notes: 'Entwendung von MD-Eigentum, Medikamenten oder Geldern.'
  },
  {
    id: 's7',
    infraction: 'Weitergabe vertraulicher Daten',
    penalty: 'Suspendierung / Kündigung',
    severity: 'termination',
    notes: 'Bruch der ärztlichen Schweigepflicht gegenüber Dritten.'
  },
  {
    id: 's8',
    infraction: 'Schwere Befugnisüberschreitung',
    penalty: 'Kündigung',
    severity: 'termination',
    notes: 'Treffen von Führungsentscheidungen oder Einsatzbefehlen ohne Legitimation.'
  },
  {
    id: 's9',
    infraction: 'Massive Regelverstöße',
    penalty: 'Fristlose Kündigung',
    severity: 'instant_termination',
    notes: 'Schwerwiegende Zuwiderhandlung gegen Grundsätze des Medical Departments.'
  }
];

export const PARAGRAPHS_DATA: ParagraphSection[] = [
  {
    id: 'p1',
    number: 1,
    paragraphStr: '§1',
    title: 'Allgemeine Regeln',
    category: 'Grundlagen',
    summary: 'Grundsätze zu Respekt, Neutralität, Dienstkleidung und Vorgesetztenanweisungen.',
    iconName: 'ShieldCheck',
    rules: [
      'Jeder Mitarbeiter hat sich respektvoll und professionell gegenüber Patienten, Kollegen und anderen Fraktionen zu verhalten.',
      'Das Medical Department ist eine neutrale Fraktion und behandelt grundsätzlich jede Person unabhängig von Fraktion oder Herkunft.',
      'Medizinisches Personal darf nicht ohne triftigen Grund Gewalt anwenden.',
      'Dienstfahrzeuge und medizinische Ausrüstung dürfen ausschließlich für dienstliche Zwecke verwendet werden.',
      'Dienstkleidung ist während des Dienstes verpflichtend.',
      'Dienstliche Informationen und Patientendaten unterliegen der Schweigepflicht.',
      'Anweisungen von Vorgesetzten sind zu befolgen, sofern sie nicht gegen Serverregeln verstoßen.'
    ]
  },
  {
    id: 'p2',
    number: 2,
    paragraphStr: '§2',
    title: 'Einsatzregeln',
    category: 'Einsatz',
    summary: 'Notrufannahme, Gefahrenbereich-Freigabe der Polizei, Verbot des Zurücklassens & Prioritätsstaffel.',
    iconName: 'Radio',
    specialType: 'priority',
    rules: [
      'Notrufe sind schnellstmöglich anzunehmen.',
      'Bei mehreren Einsätzen gilt grundsätzlich die festgelegte Prioritätenreihenfolge (Lebensbedrohlicher Notfall > Schwerverletzte Person > Verletzte Person > Nicht dringender Einsatz).',
      'Vor Beginn der Behandlung ist die Umgebung auf Gefahren zu überprüfen.',
      'Bei aktiven Schießereien oder laufenden Gefechten darf das Medical Department das Einsatzgebiet erst betreten, wenn es von der zuständigen Polizei freigegeben wurde.',
      'Medics dürfen Patienten nicht absichtlich zurücklassen.',
      'Bei Großschadenslagen entscheidet die Einsatzleitung über die Verteilung der Einsatzkräfte.'
    ]
  },
  {
    id: 'p3',
    number: 3,
    paragraphStr: '§3',
    title: 'Behandlung',
    category: 'Einsatz',
    summary: 'RP-konforme Versorgung, Verbot von Sofortheilungen, Reanimation und Krankenhausaufenthalt.',
    iconName: 'HeartPulse',
    specialType: 'treatment',
    rules: [
      'Jeder Patient ist grundsätzlich zu behandeln.',
      'Die Behandlung muss entsprechend der Verletzung ausgespielt werden.',
      'Unrealistische Sofortheilungen sind verboten.',
      'Verletzungen müssen im RP nachvollziehbar behandelt werden.',
      'Bewusstlose Personen dürfen nicht einfach ohne Behandlung wieder aufstehen.',
      'Bei schweren Verletzungen ist eine entsprechende Behandlung bzw. ein Krankenhausaufenthalt auszuspielen.',
      'Eine Wiederbelebung darf nur durchgeführt werden, wenn sie im RP sinnvoll begründet werden kann.'
    ]
  },
  {
    id: 'p4',
    number: 4,
    paragraphStr: '§4',
    title: 'Behandlungskosten',
    category: 'Recht & Finanzen',
    summary: 'Abrechnung nach offizieller Preisliste, Verbot privater Absprachen & Notfallbehandlungspflicht.',
    iconName: 'Receipt',
    rules: [
      'Behandlungskosten sind nach der offiziellen Preisliste abzurechnen.',
      'Mitarbeiter dürfen keine privaten Preise mit Patienten vereinbaren.',
      'Geld darf nicht persönlich angenommen oder unterschlagen werden.',
      'Bei lebensbedrohlichen Notfällen darf die Behandlung nicht aufgrund fehlender Zahlungsmittel verweigert werden.',
      'Rechnungen müssen wahrheitsgemäß und nachvollziehbar erstellt werden.',
      'Rabatte dürfen nur von dazu berechtigten Führungskräften vergeben werden.'
    ]
  },
  {
    id: 'p5',
    number: 5,
    paragraphStr: '§5',
    title: 'Zusammenarbeit mit Polizei & anderen Fraktionen',
    category: 'Fraktion & Disziplin',
    summary: 'Kooperation mit PD/FD, Tatortsicherung & Grenzen der Weitergabe von Patientendaten.',
    iconName: 'Handshake',
    rules: [
      'Das Medical Department arbeitet mit Polizei, Feuerwehr und anderen Einsatzkräften zusammen.',
      'Medizinische Informationen dürfen nur weitergegeben werden, wenn dies durch das RP bzw. die Serverregeln erlaubt ist.',
      'Medics dürfen sich nicht grundlos in Polizeieinsätze einmischen.',
      'Polizei und andere Einsatzkräfte dürfen medizinische Behandlungen nicht ohne RP-Grund behindern.',
      'Ein Medic darf einen Tatort nur betreten, wenn die Lage ausreichend gesichert ist.'
    ]
  },
  {
    id: 'p6',
    number: 6,
    paragraphStr: '§6',
    title: 'Fahrzeuge',
    category: 'Einsatz',
    summary: 'Fahrberechtigung, Blaulicht- und Sondersignale, Parkordnung und Vorrang im Straßenverkehr.',
    iconName: 'Ambulance',
    specialType: 'vehicles',
    rules: [
      'Einsatzfahrzeuge dürfen nur von dafür ausgebildeten Mitarbeitern gefahren werden.',
      'Blaulicht und Martinshorn dürfen nur bei Einsatzfahrten verwendet werden.',
      'Einsatzfahrzeuge dürfen nicht für private Fahrten genutzt werden.',
      'Fahrzeuge sind nach jedem Einsatz ordentlich abzustellen.',
      'Fahrzeuge dürfen nicht absichtlich beschädigt oder zweckentfremdet werden.',
      'Rettungsfahrzeuge haben im Einsatz Vorrang.'
    ]
  },
  {
    id: 'p7',
    number: 7,
    paragraphStr: '§7',
    title: 'Verhalten im Dienst',
    category: 'Fraktion & Disziplin',
    summary: 'Alkohol-/Drogenverbot, Verbot von Trolling/RDM/VDM/Fail-RP und Korruptionsregelung.',
    iconName: 'UserCheck',
    rules: [
      'Alkohol und Drogen sind während des Dienstes verboten.',
      'Trolling, RDM, VDM und Fail-RP sind verboten.',
      'Dienstliche Befugnisse dürfen nicht zum eigenen Vorteil ausgenutzt werden.',
      'Korruption ist nur erlaubt, wenn sie ausdrücklich im Server-RP vorgesehen ist.',
      'Das Medical Department darf nicht für persönliche Konflikte missbraucht werden.',
      'Mitarbeiter haben sich gegenüber Patienten stets professionell zu verhalten.'
    ]
  },
  {
    id: 'p8',
    number: 8,
    paragraphStr: '§8',
    title: 'Schweigepflicht',
    category: 'Recht & Finanzen',
    summary: 'Vertraulichkeit von Patientendaten, Verbot der Weitergabe an Dritte & Suspendierungsdrohung.',
    iconName: 'Lock',
    specialType: 'confidentiality',
    rules: [
      'Patientendaten sind vertraulich.',
      'Verletzungen, Diagnosen und persönliche Informationen dürfen nicht ohne RP-Grund weitergegeben werden.',
      'Die Weitergabe von Patientendaten an Freunde, Fraktionen oder andere Spieler ist verboten, sofern keine entsprechende Berechtigung besteht.',
      'Verstöße gegen die Schweigepflicht können zu einer sofortigen Suspendierung führen.'
    ]
  },
  {
    id: 'p9',
    number: 9,
    paragraphStr: '§9',
    title: 'Rangordnung',
    category: 'Fraktion & Disziplin',
    summary: 'Weisungsbefugnis, Beförderungskriterien, Beschwerdeweg und interne Streitbeilegung.',
    iconName: 'Award',
    rules: [
      'Höherrangige Mitarbeiter sind gegenüber niedrigeren Rängen weisungsbefugt.',
      'Ranghöhere dürfen ihre Position nicht missbrauchen.',
      'Beförderungen erfolgen nach Leistung, Aktivität, Verhalten und Ausbildung.',
      'Beschwerden gegen Vorgesetzte können an die nächsthöhere Führungsebene gerichtet werden.',
      'Interne Streitigkeiten werden nicht öffentlich im RP ausgetragen.'
    ]
  },
  {
    id: 'p10',
    number: 10,
    paragraphStr: '§10',
    title: 'Sanktionen',
    category: 'Strafen',
    summary: 'Strafenkatalog bei Pflichtverletzungen von Verwarnung bis zur fristlosen Kündigung.',
    iconName: 'AlertTriangle',
    specialType: 'sanctions',
    rules: [
      'Verstöße gegen das Dienstregelwerk werden entsprechend der Schwere des Vergehens durch die Führungsebene sanktioniert.',
      'Wiederholte Verstöße führen zu einer automatischen Verschärfung der Strafmaßnahme.',
      'Jede verhängte Sanktion wird in der Personalakte des Mitarbeiters dokumentiert.'
    ]
  },
  {
    id: 'p11',
    number: 11,
    paragraphStr: '§11',
    title: 'Schlussbestimmungen',
    category: 'Grundlagen',
    summary: 'Gültigkeit, Weisungsvorbehalt der Leitung, Verhältnis zu Serverregeln & Dienstantritts-Bestätigung.',
    iconName: 'FileText',
    specialType: 'closing',
    rules: [
      'Unwissenheit schützt nicht vor Konsequenzen.',
      'Das Regelwerk kann durch die Leitung des Medical Departments angepasst werden.',
      'Sonderfälle werden durch die Führungsebene entschieden.',
      'Bei Konflikten zwischen diesem Regelwerk und den übergeordneten Serverregeln gelten immer die Serverregeln.',
      'Jeder Mitarbeiter bestätigt mit seinem Dienstantritt, das Regelwerk gelesen und verstanden zu haben.'
    ]
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Ein Medic erhält gleichzeitig 3 Einsätze: Ein Schussopfer mit Herzstillstand, eine Person mit gebrochenem Bein und eine Routine-Verlegung. Welcher Einsatz hat Priorität?',
    options: [
      'Die Person mit dem gebrochenen Bein, da es schneller geht.',
      'Der lebensbedrohliche Notfall (Schussopfer / Herzstillstand) nach Priorität 1.',
      'Die Routine-Verlegung, da sie zuerst gemeldet wurde.',
      'Der Medic entscheidet frei nach Lust und Laune.'
    ],
    correctIndex: 1,
    explanation: 'Nach §2 gilt: Lebensbedrohliche Notfälle haben immer Vorrang vor Schwerverletzten, Verletzten und Routinefahrten.',
    relevantParagraph: '§2 Einsatzregeln'
  },
  {
    id: 2,
    question: 'Am Einsatzort findet aktuell noch ein offener Schusswechsel zwischen Gangs und der Polizei statt. Wie verhält sich das MD-Personal?',
    options: [
      'Sofort in die Schießerei rennen und Patienten retten.',
      'Das Einsatzgebiet erst betreten, sobald die zuständige Polizei die Lage gesichert und freigegeben hat.',
      'Mit einer Dienstwaffe in den Kampf eingreifen.',
      'Den Einsatz sofort ohne Rückmeldung abbrechen und offline gehen.'
    ],
    correctIndex: 1,
    explanation: 'Nach §2 & §5 darf ein Medic den Tatort erst betreten, wenn die Umgebung gesichert und von der Polizei offiziell freigegeben wurde.',
    relevantParagraph: '§2 & §5 Zusammenarbeit mit Polizei'
  },
  {
    id: 3,
    question: 'Ein befreundeter Spieler fragt nach der Krankenakte und den Diagnosen eines prominenten Fraktionsmitglieds. Was ist zu tun?',
    options: [
      'Die Daten weitergeben, wenn er dafür gut bezahlt.',
      'Die Daten im RP weitergeben, da er ein Freund ist.',
      'Die Weitergabe strikt verweigern – Patientendaten unterliegen der strengen Schweigepflicht (§8).',
      'Die Information anonym im Funk veröffentlichen.'
    ],
    correctIndex: 2,
    explanation: 'Gemäß §8 sind Patientendaten streng vertraulich. Eine unbefugte Weitergabe kann zur sofortigen Suspendierung oder Kündigung führen.',
    relevantParagraph: '§8 Schweigepflicht'
  },
  {
    id: 4,
    question: 'Darf ein Medic eine bewusstlose Person behandeln und diese steht ohne weiteres RP sofort wieder kerngesund auf?',
    options: [
      'Ja, Hauptsache es geht schnell.',
      'Nein, unrealistische Sofortheilungen sind verboten. Verletzungen müssen nachvollziehbar ausgespielt werden (§3).',
      'Nur wenn der Patient dafür extra Trinkgeld gibt.',
      'Ja, falls gerade viele andere Notrufe offen sind.'
    ],
    correctIndex: 1,
    explanation: 'Nach §3 sind unrealistische Sofortheilungen verboten. Schwerere Verletzungen erfordern ein ausführliches Ausspielen oder einen Krankenhausaufenthalt.',
    relevantParagraph: '§3 Behandlung'
  },
  {
    id: 5,
    question: 'Ein lebensbedrohlich verletzter Patient hat bei der Notfallversorgung kein Geld auf dem Bankkonto dabei. Was gilt?',
    options: [
      'Die Behandlung wird verweigert, bis Geld beschafft wird.',
      'Der Medic darf den Patienten im Wald aussetzen.',
      'Bei lebensbedrohlichen Notfällen darf die Behandlung nicht wegen fehlender Mittel verweigert werden (§4).',
      'Der Medic nimmt Gegenstände aus dem Rucksack des Patienten als Pfand.'
    ],
    correctIndex: 2,
    explanation: 'Nach §4 darf bei lebensbedrohlichen Notfällen die Behandlung niemals aufgrund fehlender Zahlungsmittel verweigert werden.',
    relevantParagraph: '§4 Behandlungskosten'
  }
];
