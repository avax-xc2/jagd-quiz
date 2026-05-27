// data/animals.ts

export type Animal = {
  slug: string
  name: string
  latinName?: string
  category: string

  grammar: {
    nominative: string
    genitive: string
  }

  facts: {
    gewicht: {
      male?: string
      female?: string
      juvenile?: string
    }

    kennzeichen?: string

    paarungszeit: string
    paarungszeitName: string

    tragzeit: {
      duration: string
      special?: string
    }

    setzzeit: {
      period: string
      young: string
    }

    saeugezeit: string

    geweihzyklus?: {
      wachstum?: string
      fegen?: string
      abwurf?: string
    }

    gehoern?: string

    nahrung: {
      type: string
      foods: string[]
    }

    beutegreifer: string[]

    schaeden: string[]

    verbreitung: string[]

    lebensraum?: string[]
  }
}

export const animals: Animal[] = [
  {
    slug: "reh",
    name: "Reh",
    latinName: "Capreolus capreolus",
    category: "Schalenwild",

    grammar: {
      nominative: "das Reh",
      genitive: "des Rehs",
    },

    facts: {
      gewicht: {
        male: "Böcke bis 23 kg",
        female: "Geissen bis 20 kg",
      },

      kennzeichen:
        "Sommerhaar rotbraun, Winterhaar graubraun. Spiegel beim Bock nierenförmig, bei der Geiss herzförmig mit Schürze.",

      paarungszeit: "Juli/August",
      paarungszeitName: "Blattzeit",

      tragzeit: {
        duration: "42 Wochen",
        special:
          "Keimruhe von August bis Dezember; effektive Tragzeit 24 Wochen",
      },

      setzzeit: {
        period: "Mai–Juni",
        young: "meist 2 Kitze",
      },

      saeugezeit: "5–6 Monate",

      geweihzyklus: {
        wachstum: "Dezember–April (ca. 100 Tage)",
        fegen: "März–Mai",
        abwurf: "Oktober–Dezember",
      },

      nahrung: {
        type: "Konzentratselektierer",
        foods: [
          "Kräuter",
          "Knospen",
          "Blätter",
          "Blüten",
          "Früchte",
          "Eicheln",
          "Bucheckern",
        ],
      },

      beutegreifer: ["Fuchs", "Luchs", "Wolf"],

      schaeden: ["Verbissschäden", "Fegeschäden"],

      verbreitung: [
        "Ganze Schweiz",
        "höchste Dichte im Mittelland",
        "bis zur Waldgrenze",
      ],

      lebensraum: [
        "strukturreiches Gelände",
        "Waldränder",
        "Grenzzonen zwischen Wald und Offenland",
        "Waldlichtungen",
      ],
    },
  },

  {
    slug: "rothirsch",
    name: "Rothirsch",
    latinName: "Cervus elaphus",
    category: "Schalenwild",

    grammar: {
      nominative: "der Rothirsch",
      genitive: "des Rothirsches",
    },

    facts: {
      gewicht: {
        male: "Stiere bis 200 kg",
        female: "Kühe/Tiere bis 100 kg",
      },

      paarungszeit: "Mitte September–Mitte Oktober",
      paarungszeitName: "Brunft",

      tragzeit: {
        duration: "34 Wochen",
      },

      setzzeit: {
        period: "Mai/Juni",
        young: "meist 1 Kalb",
      },

      saeugezeit: "ca. 6 Monate",

      geweihzyklus: {
        wachstum: "Februar–Juli (ca. 120 Tage)",
        fegen: "Juli/August",
        abwurf: "Februar/März",
      },

      nahrung: {
        type: "Mischäser",
        foods: [
          "Gräser",
          "Kräuter",
          "Blätter",
          "Knospen",
          "grüne Triebe",
          "Obst",
          "Baumfrüchte",
          "Getreide",
          "Rinde",
        ],
      },

      beutegreifer: ["Wolf", "Luchs (nur schwache Tiere)"],

      schaeden: [
        "Verbissschäden",
        "Fegeschäden",
        "Schälschäden",
      ],

      verbreitung: [
        "ganze Schweiz",
        "vor allem Alpen und Voralpen",
        "Jura",
        "Mittelland",
      ],

      lebensraum: [
        "ruhige Waldgebiete",
        "Voralpen",
        "Alpen",
        "Waldwiesen",
        "alpine Zonen im Sommer",
      ],
    },
  },

  {
    slug: "gaemse",
    name: "Gams",
    latinName: "Rupicapra rupicapra",
    category: "Schalenwild",

    grammar: {
      nominative: "die Gams",
      genitive: "der Gams",
    },

    facts: {
      gewicht: {
        male: "Böcke bis 35 kg",
        female: "Geissen bis 25 kg",
      },

      paarungszeit: "November/Dezember",
      paarungszeitName: "Brunft",

      tragzeit: {
        duration: "26 Wochen",
      },

      setzzeit: {
        period: "Mitte Mai–Mitte Juni",
        young: "1 Kitz",
      },

      saeugezeit: "ca. 6 Monate",

      gehoern:
        "Beide Geschlechter tragen rund 25 cm lange hakig gekrümmte Hörner (Krucken). Bockhörner dicker und stärker gekrümmt.",

      nahrung: {
        type: "Mischäser",
        foods: [
          "Gräser",
          "Kräuter",
          "Triebe",
          "Blätter",
          "Laubgehölze",
          "Zwergsträucher",
          "Nadeln",
          "Flechten",
        ],
      },

      beutegreifer: [
        "Luchs",
        "Wolf",
        "Steinadler (vor allem Jungtiere)",
      ],

      schaeden: ["Verbissschäden"],

      verbreitung: [
        "Alpen",
        "Voralpen",
        "Jura",
        "kleine Kolonien im Mittelland",
      ],

      lebensraum: [
        "steile Wälder",
        "alpines Gelände",
        "felsige Gebiete",
        "Hochgebirge",
      ],
    },
  },

  {
    slug: "steinbock",
    name: "Steinbock",
    latinName: "Capra ibex",
    category: "Schalenwild",

    grammar: {
      nominative: "der Steinbock",
      genitive: "des Steinbocks",
    },

    facts: {
      gewicht: {
        male: "Böcke bis 80 kg",
        female: "Geissen bis 35 kg",
      },

      paarungszeit: "Dezember/Januar",
      paarungszeitName: "Brunft",

      tragzeit: {
        duration: "24 Wochen (6 Monate)",
      },

      setzzeit: {
        period: "Juni",
        young: "1 Kitz",
      },

      saeugezeit: "4–6 Monate",

      gehoern:
        "Beide Geschlechter tragen Hörner. Böcke bis ca. 100 cm, Geissen bis ca. 30 cm.",

      nahrung: {
        type: "Raufutterfresser",
        foods: [
          "Gras",
          "Kräuter",
          "Flechten",
          "Nadeln",
        ],
      },

      beutegreifer: [
        "Steinadler (vor allem Jungtiere)",
        "selten Wolf",
      ],

      schaeden: [
        "Trittschäden",
        "Schlagschäden",
        "Verbissschäden",
      ],

      verbreitung: [
        "Alpengebiet zwischen 1600–3000 m ü. M.",
        "kleine Kolonie im Jura (NE)",
      ],

      lebensraum: [
        "Felsgebirge",
        "Hochalpen",
        "steiles alpines Gelände",
      ],
    },
  },

  {
    slug: "wildschwein",
    name: "Wildschwein",
    latinName: "Sus scrofa",
    category: "Schalenwild",

    grammar: {
      nominative: "das Wildschwein",
      genitive: "des Wildschweins",
    },

    facts: {
      gewicht: {
        male: "Keiler bis 150 kg",
        female: "Bachen bis 90 kg",
        juvenile:
          "Überläufer 30–80 kg, Frischlinge bis 40 kg",
      },

      paarungszeit:
        "Hauptrauschzeit November–Februar; ganzjährige Fortpflanzung möglich",

      paarungszeitName: "Rauschzeit",

      tragzeit: {
        duration: "16–17 Wochen",
        special: "Kurzregel: 3 Monate, 3 Wochen, 3 Tage",
      },

      setzzeit: {
        period: "März–Juni",
        young: "4–8 Frischlinge",
      },

      saeugezeit: "3–4 Monate",

      nahrung: {
        type: "Allesfresser",
        foods: [
          "Wurzeln",
          "Früchte",
          "Eicheln",
          "Bucheckern",
          "Mais",
          "Getreide",
          "Würmer",
          "Kleintiere",
        ],
      },

      beutegreifer: ["Wolf"],

      schaeden: [
        "Wühlschäden",
        "Frassschäden",
      ],

      verbreitung: [
        "Mittelland",
        "Jurabogen",
        "Tessin",
        "in den Alpen kaum Standwild",
      ],

      lebensraum: [
        "Wälder",
        "landwirtschaftliche Kulturen",
        "Schilfgebiete",
        "Auen",
      ],
    },
  },
]