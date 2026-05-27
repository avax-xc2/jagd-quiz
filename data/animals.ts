export type Animal = {
  slug: string
  name: string

  category: "schalenwild" | "raubwild" | "nagetiere" | "hasentiere"

  systematik: string[]

  gewicht: string
  paarungszeit: string
  tragzeit: string
  setzzeit: string
  saeugezeit: string
  nahrung: string
  beutegreifer: string
  verbreitung: string
}

export const animals: Animal[] = [
  // =========================
  // SCHALENWILD
  // =========================

  {
    slug: "reh",
    name: "Reh",
    category: "schalenwild",

    systematik: ["Paarhufer", "Wiederkäuer", "Reh"],

    gewicht: "Böcke bis 23 kg, Geissen bis 20 kg",
    paarungszeit: "Juli/August",
    tragzeit: "42 Wochen mit Keimruhe; effektive Tragzeit 24 Wochen",
    setzzeit: "Mai–Juni; meist 2 Kitze",
    saeugezeit: "ca. 5–6 Monate",
    nahrung:
      "Kräuter, Knospen, Blätter, Blüten, Früchte, Eicheln, Buchnüsschen",
    beutegreifer: "Fuchs, Luchs, Wolf",
    verbreitung: "Ganze Schweiz; höchste Dichten im Mittelland",
  },

  {
    slug: "rothirsch",
    name: "Rothirsch",
    category: "schalenwild",

    systematik: ["Paarhufer", "Wiederkäuer", "Rothirsch"],

    gewicht: "Stiere bis 200 kg, Kühe bis 100 kg",
    paarungszeit: "Mitte September–Mitte Oktober",
    tragzeit: "34 Wochen",
    setzzeit: "Mai/Juni; meist 1 Kalb",
    saeugezeit: "ca. 6 Monate",
    nahrung:
      "Gräser, Kräuter, Blätter, Knospen, grüne Triebe, Baumfrüchte",
    beutegreifer: "Wolf; Luchs nur schwache Tiere",
    verbreitung: "Ganze Schweiz; vor allem Alpen und Voralpen",
  },

  {
    slug: "gaemse",
    name: "Gämse",
    category: "schalenwild",

    systematik: ["Paarhufer", "Wiederkäuer", "Gämse"],

    gewicht: "Böcke bis 35 kg, Geissen bis 25 kg",
    paarungszeit: "November/Dezember",
    tragzeit: "26 Wochen",
    setzzeit: "Ab Mitte Mai–Mitte Juni; 1 Kitz",
    saeugezeit: "ca. 6 Monate",
    nahrung:
      "Gräser, Kräuter, Triebe, Blätter, Nadeln, Flechten",
    beutegreifer: "Luchs, Wolf, Steinadler",
    verbreitung: "Alpen, Voralpen, Jura",
  },

  {
    slug: "steinbock",
    name: "Steinbock",
    category: "schalenwild",

    systematik: ["Paarhufer", "Wiederkäuer", "Steinbock"],

    gewicht: "Böcke bis 80 kg, Geissen bis 35 kg",
    paarungszeit: "Dezember/Januar",
    tragzeit: "24 Wochen",
    setzzeit: "Juni; 1 Kitz",
    saeugezeit: "4–6 Monate",
    nahrung: "Gras, Kräuter, Flechten, Nadeln",
    beutegreifer: "Steinadler, selten Wolf",
    verbreitung: "Alpengebiet zwischen 1600–3000 m ü. M.",
  },

  {
    slug: "wildschwein",
    name: "Wildschwein",
    category: "schalenwild",

    systematik: ["Paarhufer", "Nichtwiederkäuer", "Wildschwein"],

    gewicht: "Keiler bis 150 kg, Bachen bis 90 kg",
    paarungszeit: "November–Februar",
    tragzeit: "16–17 Wochen",
    setzzeit: "März–Juni; 4–8 Frischlinge",
    saeugezeit: "3–4 Monate",
    nahrung: "Allesfresser",
    beutegreifer: "Wolf",
    verbreitung: "Mittelland, Jurabogen, Tessin",
  },

  // =========================
  // RAUBWILD
  // =========================

  {
    slug: "wolf",
    name: "Wolf",
    category: "raubwild",

    systematik: ["Raubtier", "Hundeartige", "Wolf"],

    gewicht: "25–45 kg",
    paarungszeit: "Januar–März",
    tragzeit: "2 Monate",
    setzzeit: "Ende März–Mai; 3–8 Welpen",
    saeugezeit: "6–8 Wochen",
    nahrung: "Fleisch, aber auch Früchte",
    beutegreifer: "keine",
    verbreitung: "Im Alpen- und Voralpenraum",
  },

  {
    slug: "luchs",
    name: "Eurasischer Luchs",
    category: "raubwild",

    systematik: ["Raubtier", "Katzenartige", "Luchs"],

    gewicht: "Kuder bis 32 kg, Luchsin bis 21 kg",
    paarungszeit: "Februar–April",
    tragzeit: "10 Wochen",
    setzzeit: "Ende Mai/Anfang Juni; 2–4 Jungtiere",
    saeugezeit: "9 Wochen",
    nahrung:
      "Fleischfresser; v. a. Rehe, Gämsen, vereinzelt Hasen, Füchse, Schafe",
    beutegreifer: "Wolf",
    verbreitung: "Jura, Alpenraum",
  },

  {
    slug: "fuchs",
    name: "Rotfuchs",
    category: "raubwild",

    systematik: ["Raubtier", "Hundeartige", "Fuchs"],

    gewicht: "Rüden bis 9 kg, Fähen bis 6 kg",
    paarungszeit: "Januar/Februar",
    tragzeit: "7–8 Wochen",
    setzzeit: "März/April; 4–7 Welpen",
    saeugezeit: "7 Wochen",
    nahrung: "Allesfresser",
    beutegreifer: "Steinadler, Luchs, Wolf",
    verbreitung: "Ganze Schweiz unterhalb 2500 m ü. M.",
  },

  {
    slug: "dachs",
    name: "Dachs",
    category: "raubwild",

    systematik: ["Raubtier", "Marderartige", "Dachs"],

    gewicht: "Rüden bis 16 kg und mehr",
    paarungszeit: "Januar–März",
    tragzeit:
      "Keimruhe 2–9 Monate; effektive Tragzeit 40–50 Tage",
    setzzeit: "Januar–März; 2–5 Welpen",
    saeugezeit: "Bis 5 Monate",
    nahrung: "Allesfresser",
    beutegreifer: "Wolf",
    verbreitung: "Ganze Schweiz unterhalb der Waldgrenze",
  },

  {
    slug: "baummarder",
    name: "Baummarder",
    category: "raubwild",

    systematik: ["Raubtier", "Marderartige", "Baummarder"],

    gewicht: "Rüden bis 1,8 kg, Fähen bis 1,2 kg",
    paarungszeit: "Juni–August",
    tragzeit: "8–9 Monate mit Keimruhe",
    setzzeit: "März/April; 1–6 Junge",
    saeugezeit: "-",
    nahrung: "Allesfresser",
    beutegreifer: "Habicht, Fuchs",
    verbreitung: "Ganze Schweiz bis zur Baumgrenze",
  },

  {
    slug: "steinmarder",
    name: "Steinmarder",
    category: "raubwild",

    systematik: ["Raubtier", "Marderartige", "Steinmarder"],

    gewicht: "Rüden bis 2 kg, Fähen bis 1,7 kg",
    paarungszeit: "Juli/August",
    tragzeit: "8–9 Monate; Keimruhe bis Dezember",
    setzzeit: "März–Mai; 2–5 Junge",
    saeugezeit: "-",
    nahrung: "Allesfresser",
    beutegreifer: "Fuchs, Habicht",
    verbreitung: "Ganze Schweiz; auch im Gebirge",
  },

  {
    slug: "hermelin",
    name: "Hermelin",
    category: "raubwild",

    systematik: ["Raubtier", "Marderartige", "Hermelin"],

    gewicht: "Männchen bis 300 g, Weibchen bis 200 g",
    paarungszeit: "April–Juli",
    tragzeit: "280 Tage; sehr lange Keimruhe",
    setzzeit: "April–Mai; 3–7 Junge",
    saeugezeit: "-",
    nahrung: "Fleischfresser; v. a. Mäuse",
    beutegreifer: "Fuchs, Marder, grössere Greifvögel",
    verbreitung:
      "Ganze Schweiz bis 3000 m ü. M.; Wiesen, Gebüsche, Lesesteinhaufen",
  },

  {
    slug: "iltis",
    name: "Iltis",
    category: "raubwild",

    systematik: ["Raubtier", "Marderartige", "Iltis"],

    gewicht: "Rüden bis 1,5 kg, Fähen bis 1 kg",
    paarungszeit: "März/April",
    tragzeit: "42 Tage",
    setzzeit: "Mai–Juni; 3–7 Junge",
    saeugezeit: "-",
    nahrung:
      "Fleischfresser (Frösche, Mäuse, Aas); legt Nahrungsdepots an",
    beutegreifer: "Fuchs, Marder, Uhu",
    verbreitung:
      "Ganze Schweiz bis ca. 1300 m ü. M.; Waldränder, Hecken, Ufergehölze",
  },

  {
    slug: "fischotter",
    name: "Fischotter",
    category: "raubwild",

    systematik: ["Raubtier", "Marderartige", "Fischotter"],

    gewicht: "6–14 kg",
    paarungszeit: "ganzjährig",
    tragzeit: "2 Monate",
    setzzeit: "ganzjährig; 1–4 Junge",
    saeugezeit: "-",
    nahrung: "Fleischfresser; hauptsächlich Fische",
    beutegreifer: "Wolf, Luchs, Hunde",
    verbreitung:
      "Inn, Rhein, Rhone, Ticino; kleine Population an der Aare",
  },

  {
    slug: "braunbaer",
    name: "Braunbär",
    category: "raubwild",

    systematik: ["Raubtier", "Bärenartige", "Braunbär"],

    gewicht:
      "Männchen 120–350 kg, Weibchen 80–160 kg",
    paarungszeit: "Mai–Juli",
    tragzeit:
      "Keimruhe bis November; effektive Tragzeit 6–8 Wochen",
    setzzeit: "Januar–Februar; 2–3 Junge",
    saeugezeit: "1,5–2,5 Jahre Führungszeit",
    nahrung:
      "Pflanzliche Nahrung sowie Insekten, Aas und Säuger",
    beutegreifer:
      "Bärenmännchen töten gelegentlich Jungtiere",
    verbreitung:
      "Heute kein Bärenbestand in der Schweiz; wandernde Einzeltiere",
  },

  // =========================
  // NAGETIERE
  // =========================

  {
    slug: "alpenmurmeltier",
    name: "Alpenmurmeltier",
    category: "nagetiere",

    systematik: ["Nagetiere", "Hörnchenartige", "Alpenmurmeltier"],

    gewicht: "3–6 kg",
    paarungszeit: "April/Mai",
    tragzeit: "33 Tage",
    setzzeit: "Mai/Juni; 2–3 Junge",
    saeugezeit: "4–5 Wochen",
    nahrung: "Pflanzenfresser",
    beutegreifer: "Steinadler, Fuchs",
    verbreitung:
      "Weiden der alpinen und subalpinen Stufe; einzelne Vorkommen im Jura",
  },

  {
    slug: "biber",
    name: "Biber",
    category: "nagetiere",

    systematik: ["Nagetiere", "Biberartige", "Biber"],

    gewicht: "20–30 kg",
    paarungszeit: "Januar/Februar",
    tragzeit: "106 Tage",
    setzzeit: "April–Juni; 2–3 Junge",
    saeugezeit: "ca. 8 Wochen",
    nahrung: "Pflanzenfresser",
    beutegreifer: "Wolf, Bär, Hunde",
    verbreitung: "Gewässer unter rund 700 m ü. M.",
  },

  // =========================
  // HASENTIERE
  // =========================

  {
    slug: "feldhase",
    name: "Feldhase",
    category: "hasentiere",

    systematik: ["Hasentiere", "Hasenartige", "Feldhase"],

    gewicht: "3–6 kg",
    paarungszeit: "3–4 Würfe pro Jahr",
    tragzeit: "42 Tage",
    setzzeit: "Februar–September; 2–3 Junge",
    saeugezeit: "-",
    nahrung: "Gräser, Kräuter, Kulturpflanzen",
    beutegreifer:
      "Fuchs, Rabenvögel, verwilderte Hauskatzen, Greifvögel und Eulen",
    verbreitung:
      "Ganze Schweiz bis ca. 2000 m ü. M.; besonders Ackerbaugebiete im Mittelland",
  },

  {
    slug: "schneehase",
    name: "Schneehase",
    category: "hasentiere",

    systematik: ["Hasentiere", "Hasenartige", "Schneehase"],

    gewicht: "ca. 3 kg",
    paarungszeit: "2–3 Würfe pro Jahr",
    tragzeit: "ca. 50 Tage",
    setzzeit: "April–August; 2–5 Junge",
    saeugezeit: "-",
    nahrung:
      "Gräser, Kräuter; im Winter Gehölz und Rinde",
    beutegreifer:
      "Fuchs, Luchs, Uhu, Kolkrabe, Steinadler",
    verbreitung:
      "Alpen und Voralpen; fehlt im Jura",
  },
]