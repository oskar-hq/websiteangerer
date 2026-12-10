/**
 * Zentrale Kontaktdaten. Hier ändern – die ganze Seite übernimmt es automatisch.
 * Die Telefonnummer steht bewusst nirgends auf der Seite – Kontakt nur per Rückruf-Formular.
 */
export const site = {
  name: 'Marvin Angerer',
  /** Kurzform für kleine Flächen */
  short: 'Angerer',
  claim: 'Ein Name. Ein Anruf. Das Beste, was Deutschland zu bieten hat.',
};

/**
 * Suchmaschinen: Titel und Beschreibung der Startseite (Google-Ergebnis, Teilen-Vorschau).
 * Begriffe nach Suchvolumen in Deutschland (OpenSEO): Köln, Social Media, Video, Creator-Management, Thumbnails.
 */
export const seo = {
  title: 'Marvin Angerer – Design, Video & Social Media aus Köln',
  description:
    'Thumbnails, Videos, Social Media und Creator-Booking: Marvin Angerer aus Köln und sein Netzwerk haben schon für Red Bull, Netflix & Papaplatte gearbeitet. Ein Anruf genügt.',
};

/**
 * Angaben für Impressum und Datenschutzerklärung.
 * E-Mail ist im Impressum Pflicht (§ 5 DDG).
 */
export const legal = {
  street: 'Am Alten Güterbahnhof 17',
  city: '50825 Köln',
  email: 'office.angerermarvin@gmail.com',
  /** Umsatzsteuer-Identifikationsnummer nach § 27a UStG */
  vatId: 'DE366928206',
};

/**
 * Rückruf-Formular: Besucher hinterlassen ihre Nummer, Marvin bekommt eine E-Mail.
 * Dienst: Web3Forms (kostenlos). Auf https://web3forms.com mit Marvins E-Mail einen
 * Access Key erzeugen und hier eintragen. Solange er leer ist, wird nichts verschickt.
 */
export const callback = {
  endpoint: 'https://api.web3forms.com/submit',
  accessKey: '0df4eda0-b143-47df-a735-deaa8dfb8847',
};

export const disciplines = [
  { id: 'design', label: 'Design', line: 'Plakate, Key Visuals, Thumbnails, Corporate Design.' },
  { id: 'video', label: 'Video', line: 'Produktion, Schnitt, Live-Produktion.' },
  { id: 'social', label: 'Content & Social', line: 'Content-Strategie, Contentplanung und -Erstellung. Das Komplettpaket.' },
  { id: 'management', label: 'Management', line: 'Vermittlung in die Creator-Welt, Booking, Events.' },
  { id: 'software', label: 'Software', line: 'KI & Optimierung für Outreach und Operatives – Ylva Labs.' },
  { id: 'consulting', label: 'Consulting', line: 'Social-Media-Content-Strategie, Business Development für Kreativ-Dienstleister, Sales.' },
] as const;

/**
 * Arbeiten: Antworten auf „Wonach suchst du?“ (neben „Weiß ich noch nicht“ = alles).
 * Eine Arbeit passt, wenn ihre Art (kind) oder Disziplin hier steht. Antworten ohne Arbeiten werden ausgeblendet.
 */
export const searches = [
  { id: 'thumbnails', label: 'Thumbnails', kinds: ['Thumbnail'], disciplines: [] },
  { id: 'key-visuals', label: 'Key Visuals & Plakate', kinds: ['Key Visual', 'Plakat'], disciplines: [] },
  { id: 'software', label: 'Software', kinds: [], disciplines: ['software'] },
] as const satisfies readonly { id: string; label: string; kinds: readonly string[]; disciplines: readonly string[] }[];

export type DisciplineId = (typeof disciplines)[number]['id'];
