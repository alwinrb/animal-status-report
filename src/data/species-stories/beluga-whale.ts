import type { SpeciesStory } from '../../lib/species-story';

const noaaSpecies = {
  title: 'Beluga Whale',
  url: 'https://www.fisheries.noaa.gov/species/beluga-whale',
  publisher: 'NOAA Fisheries',
};

const hobbs2015 = {
  title: 'Estimated Abundance and Trend in Aerial Counts of Beluga Whales in Cook Inlet, Alaska, 1994–2012',
  url: 'https://spo.nmfs.noaa.gov/sites/default/files/pdf-content/MFR/mfr771/mfr7712.pdf',
  publisher: 'Hobbs et al., Marine Fisheries Review (2015)',
  shortLabel: 'Hobbs 2015',
};

const goetz2023 = {
  title: 'Abundance of belugas in Cook Inlet, Alaska, June 2021 and June 2022',
  url: 'https://www.fisheries.noaa.gov/s3/2023-06/PR2023-03.pdf',
  publisher: 'Goetz et al., AFSC Processed Report 2023-03, NOAA Fisheries',
  shortLabel: 'NOAA 2023',
};

const goetz2026 = {
  title: 'Transitioning to line-transect distance sampling: updated abundance and trend estimates for endangered Cook Inlet beluga whales',
  url: 'https://doi.org/10.1002/jwmg.70324',
  publisher: 'Goetz et al., Journal of Wildlife Management (2026)',
  shortLabel: 'Goetz 2026',
};

const depleted = {
  title: 'Beluga Whale: Cook Inlet stock assessment',
  url: 'https://www.fisheries.noaa.gov/s3/2026-04/beluga-whale-delphinapterus-leucas-cook-inlet-stock.pdf',
  publisher: 'NOAA Fisheries',
};

const esaListing = {
  title: 'Endangered Status for the Cook Inlet Beluga Whale',
  url: 'https://www.federalregister.gov/documents/2008/10/22/E8-25100/endangered-and-threatened-species-endangered-status-for-the-cook-inlet-beluga-whale',
  publisher: 'Federal Register, NOAA Fisheries (2008)',
};

const criticalHabitat = {
  title: 'Designation of Critical Habitat for Cook Inlet Beluga Whale',
  url: 'https://www.federalregister.gov/documents/2011/04/11/2011-8361/endangered-and-threatened-species-designation-of-critical-habitat-for-cook-inlet-beluga-whale',
  publisher: 'Federal Register, NOAA Fisheries (2011)',
};

const surveyEstimate = {
  en: 'survey estimate',
  nl: 'schatting van de telling',
  es: 'estimación del censo',
  fr: 'estimation du relevé',
};

const laterSurvey = {
  en: 'later survey estimate',
  nl: 'latere schatting',
  es: 'estimación de un censo posterior',
  fr: 'estimation d’un relevé ultérieur',
};

const newMethod = {
  en: 'new survey method',
  nl: 'nieuwe telmethode',
  es: 'nuevo método de censo',
  fr: 'nouvelle méthode de relevé',
};

export const belugaWhaleStory: SpeciesStory = {
  slug: 'beluga-whale',
  lead: {
    en: 'The beluga’s closest living relative, the Cook Inlet population that is counted on its own, and the protections that followed its decline.',
    nl: 'De naaste levende verwant van de beloega, de populatie in Cook Inlet die apart wordt geteld, en de bescherming die volgde op haar achteruitgang.',
    es: 'El pariente vivo más cercano de la beluga, la población de Cook Inlet que se cuenta por separado, y las protecciones que siguieron a su declive.',
    fr: 'Le plus proche parent vivant du béluga, la population de Cook Inlet dénombrée à part, et les protections qui ont suivi son déclin.',
  },
  familyTree: {
    insight: {
      en: 'The beluga and the narwhal are each other’s closest living relatives, and the only two living members of their family. They split roughly 6 million years ago, yet a hybrid between them has been documented in the wild.',
      nl: 'De beloega en de narwal zijn elkaars naaste levende verwanten, en de enige twee levende leden van hun familie. Ze splitsten zich ruwweg 6 miljoen jaar geleden, en toch is er in het wild een hybride tussen beide beschreven.',
      es: 'La beluga y el narval son el pariente vivo más cercano el uno del otro, y los dos únicos miembros vivos de su familia. Se separaron hace unos 6 millones de años, y aun así se ha documentado un híbrido entre ambos en libertad.',
      fr: 'Le béluga et le narval sont le plus proche parent vivant l’un de l’autre, et les deux seuls membres vivants de leur famille. Ils se sont séparés il y a environ 6 millions d’années, et pourtant un hybride entre eux a été documenté dans la nature.',
    },
    note: {
      en: 'Open Tree of Life places the beluga and narwhal together as the only two living members of their family. The split date is an approximate molecular estimate from McGowen and colleagues (2009): about 6.3 million years ago, with a wide 95% range of about 2.7 to 10.2 million years. Status labels are IUCN Red List categories only: both species are Least Concern.',
      nl: 'Open Tree of Life plaatst de beloega en de narwal samen als de enige twee levende leden van hun familie. De splitstijd is een benaderende moleculaire schatting van McGowen en collega’s (2009): ongeveer 6,3 miljoen jaar geleden, met een ruim 95%-bereik van ongeveer 2,7 tot 10,2 miljoen jaar. De statuslabels zijn alleen IUCN-categorieën: beide soorten zijn niet bedreigd.',
      es: 'Open Tree of Life sitúa a la beluga y al narval juntos como los dos únicos miembros vivos de su familia. La fecha de separación es una estimación molecular aproximada de McGowen y colegas (2009): hace unos 6,3 millones de años, con un amplio rango del 95% de unos 2,7 a 10,2 millones de años. Las etiquetas de estado son solo categorías de la Lista Roja de la UICN: ambas especies son de preocupación menor.',
      fr: 'Open Tree of Life place le béluga et le narval ensemble comme les deux seuls membres vivants de leur famille. La date de séparation est une estimation moléculaire approximative de McGowen et ses collègues (2009) : il y a environ 6,3 millions d’années, avec un large intervalle à 95 % d’environ 2,7 à 10,2 millions d’années. Les mentions de statut sont uniquement des catégories de la Liste rouge de l’UICN : les deux espèces sont de préoccupation mineure.',
    },
    root: {
      id: 'monodontidae',
      name: {
        en: 'Monodontidae, the living white whales',
        nl: 'Monodontidae, de levende witte walvissen',
        es: 'Monodontidae, las ballenas blancas vivientes',
        fr: 'Monodontidae, les baleines blanches actuelles',
      },
      scientificName: 'Monodontidae',
      splitMya: 6.3,
      splitLabel: {
        en: 'Split c. 6.3 million years ago',
        nl: 'Splitsing ca. 6,3 miljoen jaar geleden',
        es: 'Separación hace unos 6,3 millones de años',
        fr: 'Séparation il y a env. 6,3 millions d’années',
      },
      splitSummary: {
        en: 'Beluga whale and narwhal split',
        nl: 'Beloega en narwal splitsten zich',
        es: 'La beluga y el narval se separaron',
        fr: 'Le béluga et le narval se sont séparés',
      },
      children: [
        {
          id: 'beluga',
          name: {
            en: 'Beluga whale',
            nl: 'Beloega',
            es: 'Ballena beluga',
            fr: 'Béluga',
          },
          scientificName: 'Delphinapterus leucas',
          slug: 'beluga-whale',
          current: true,
          iucnCode: 'LC',
        },
        {
          id: 'narwhal',
          name: {
            en: 'Narwhal',
            nl: 'Narwal',
            es: 'Narval',
            fr: 'Narval',
          },
          scientificName: 'Monodon monoceros',
          slug: 'narwhal',
          iucnCode: 'LC',
        },
      ],
    },
    sources: [
      {
        title: 'Open Tree of Life synthetic tree and taxonomy',
        url: 'https://tree.opentreeoflife.org/',
        publisher: 'Open Tree of Life (CC0)',
      },
      {
        title: 'Divergence date estimation and a comprehensive molecular tree of extant cetaceans',
        url: 'https://doi.org/10.1016/j.ympev.2009.08.018',
        publisher: 'McGowen, Spaulding & Gatesy, Molecular Phylogenetics and Evolution (2009)',
      },
      {
        title: 'Narwhal genome reveals long-term low genetic diversity despite current large abundance size',
        url: 'https://doi.org/10.1016/j.isci.2019.03.023',
        publisher: 'Westbury et al., iScience (2019)',
      },
    ],
  },
  population: {
    heading: {
      en: 'Cook Inlet beluga whales, Alaska',
      nl: 'Beloega’s van Cook Inlet, Alaska',
      es: 'Belugas de Cook Inlet, Alaska',
      fr: 'Bélugas de Cook Inlet, Alaska',
    },
    trend: {
      en: 'This is only the Cook Inlet population in Alaska. It fell sharply in the 1990s and has stayed in the low hundreds.',
      nl: 'Dit is alleen de populatie in Cook Inlet in Alaska. Die zakte in de jaren negentig sterk en bleef daarna in de lage honderden.',
      es: 'Esto es solo la población de Cook Inlet, en Alaska. Cayó con fuerza en los años noventa y desde entonces se ha mantenido en unos pocos cientos.',
      fr: 'Il s’agit seulement de la population de Cook Inlet, en Alaska. Elle a fortement baissé dans les années 1990 et reste depuis à quelques centaines d’animaux.',
    },
    counted: {
      en: 'NOAA Fisheries counts these whales from the air and adjusts for animals that are underwater or missed. An earlier Alaska count of about 1,300 in 1979 used a different method, so it is on the timeline and not on this chart. A dashed line marks a change in counting method, or a gap of several years.',
      nl: 'NOAA Fisheries telt deze walvissen vanuit de lucht en corrigeert voor dieren die onder water zijn of gemist worden. Een eerdere telling in Alaska van ongeveer 1.300 in 1979 gebruikte een andere methode, daarom staat die op de tijdlijn en niet in deze grafiek. Een stippellijn markeert een andere telmethode of een gat van meerdere jaren.',
      es: 'NOAA Fisheries cuenta estas ballenas desde el aire y corrige los animales que están bajo el agua o que no se ven. Un censo anterior de Alaska, de unas 1.300 en 1979, usó otro método, así que aparece en la cronología y no en este gráfico. Una línea discontinua marca un cambio de método o un hueco de varios años.',
      fr: 'NOAA Fisheries compte ces animaux depuis les airs et corrige ceux qui sont sous l’eau ou manqués. Un relevé antérieur de l’Alaska, d’environ 1 300 en 1979, utilisait une autre méthode : il figure donc dans la chronologie, pas sur ce graphique. Une ligne pointillée marque un changement de méthode ou un écart de plusieurs années.',
    },
    note: {
      en: 'From 1994 to 2003 the figures are revised estimates from the first regular aerial surveys. From 2004 the counts were recalculated with a newer method. The 2021 survey was too uncertain to include. NOAA’s official figure for 2022, an average of recent surveys, was 331 whales. The 2025 survey used a new flight pattern, so that point should not be read as a simple continuation of the earlier line.',
      nl: 'Van 1994 tot 2003 zijn de cijfers herziene schattingen van de eerste regelmatige vliegtuigtellingen. Vanaf 2004 werden de tellingen herberekend met een nieuwere methode. De telling van 2021 was te onzeker om op te nemen. Het officiële cijfer van NOAA voor 2022, een gemiddelde van recente tellingen, was 331 walvissen. De telling van 2025 gebruikte een nieuw vliegpatroon, dus dat punt is geen eenvoudig vervolg van de eerdere lijn.',
      es: 'De 1994 a 2003 las cifras son estimaciones revisadas de los primeros censos aéreos regulares. Desde 2004 los recuentos se recalcularon con un método más nuevo. El censo de 2021 fue demasiado incierto para incluirlo. La cifra oficial de NOAA para 2022, un promedio de censos recientes, fue de 331 ballenas. El censo de 2025 usó un nuevo patrón de vuelo, así que ese punto no debe leerse como una continuación simple de la línea anterior.',
      fr: 'De 1994 à 2003, les chiffres sont des estimations révisées des premiers relevés aériens réguliers. À partir de 2004, les comptages ont été recalculés avec une méthode plus récente. Le relevé de 2021 était trop incertain pour être retenu. Le chiffre officiel de la NOAA pour 2022, une moyenne des relevés récents, était de 331 animaux. Le relevé de 2025 a suivi un nouveau plan de vol : ce point n’est donc pas une simple suite de la ligne précédente.',
    },
    unit: {
      en: 'whales',
      nl: 'walvissen',
      es: 'ballenas',
      fr: 'baleines',
    },
    points: [
      { year: 1994, value: 653, qualifier: surveyEstimate, source: hobbs2015 },
      { year: 1995, value: 491, qualifier: surveyEstimate, source: hobbs2015 },
      { year: 1996, value: 594, qualifier: surveyEstimate, source: hobbs2015 },
      { year: 1997, value: 440, qualifier: surveyEstimate, source: hobbs2015 },
      { year: 1998, value: 347, qualifier: surveyEstimate, source: hobbs2015 },
      { year: 1999, value: 367, qualifier: surveyEstimate, source: hobbs2015 },
      { year: 2000, value: 435, qualifier: surveyEstimate, source: hobbs2015 },
      { year: 2001, value: 386, qualifier: surveyEstimate, source: hobbs2015 },
      { year: 2002, value: 313, qualifier: surveyEstimate, source: hobbs2015 },
      { year: 2003, value: 357, qualifier: surveyEstimate, source: hobbs2015 },
      { year: 2004, value: 238, qualifier: laterSurvey, source: goetz2023, dashedBefore: true },
      { year: 2005, value: 285, qualifier: laterSurvey, source: goetz2023 },
      { year: 2006, value: 268, qualifier: laterSurvey, source: goetz2023 },
      { year: 2007, value: 358, qualifier: laterSurvey, source: goetz2023 },
      { year: 2008, value: 283, qualifier: laterSurvey, source: goetz2023 },
      { year: 2009, value: 342, qualifier: laterSurvey, source: goetz2023 },
      { year: 2010, value: 415, qualifier: laterSurvey, source: goetz2023 },
      { year: 2012, value: 336, qualifier: laterSurvey, source: goetz2023 },
      { year: 2014, value: 379, qualifier: laterSurvey, source: goetz2023 },
      { year: 2016, value: 247, qualifier: laterSurvey, source: goetz2023 },
      { year: 2018, value: 269, qualifier: laterSurvey, source: goetz2023 },
      { year: 2022, value: 381, qualifier: laterSurvey, source: goetz2023 },
      { year: 2025, value: 371, qualifier: newMethod, source: goetz2026, dashedBefore: true },
    ],
  },
  timeline: {
    events: [
      {
        year: 1979,
        text: {
          en: 'An Alaska survey estimated about 1,300 belugas in Cook Inlet.',
          nl: 'Een telling in Alaska schatte ongeveer 1.300 beloega’s in Cook Inlet.',
          es: 'Un censo de Alaska estimó unas 1.300 belugas en Cook Inlet.',
          fr: 'Un relevé de l’Alaska a estimé environ 1 300 bélugas dans Cook Inlet.',
        },
        source: noaaSpecies,
      },
      {
        year: 1994,
        text: {
          en: 'Regular aerial surveys began, and the count for that year was 653 whales.',
          nl: 'De regelmatige vliegtuigtellingen begonnen, en de telling voor dat jaar was 653 walvissen.',
          es: 'Comenzaron los censos aéreos regulares, y el recuento de ese año fue de 653 ballenas.',
          fr: 'Les relevés aériens réguliers ont commencé, et le dénombrement de cette année-là était de 653 animaux.',
        },
        source: hobbs2015,
      },
      {
        year: 1998,
        text: {
          en: 'The count fell to 347 whales after a steep decline.',
          nl: 'De telling zakte naar 347 walvissen na een steile achteruitgang.',
          es: 'El recuento bajó a 347 ballenas tras un fuerte descenso.',
          fr: 'Le dénombrement est tombé à 347 animaux après un fort déclin.',
        },
        source: hobbs2015,
      },
      {
        year: 2000,
        text: {
          en: 'NOAA Fisheries designated the Cook Inlet beluga stock as depleted under the Marine Mammal Protection Act.',
          nl: 'NOAA Fisheries wees de beloegapopulatie van Cook Inlet aan als uitgeput onder de Marine Mammal Protection Act.',
          es: 'NOAA Fisheries designó la población de belugas de Cook Inlet como mermada según la Ley de Protección de Mamíferos Marinos.',
          fr: 'NOAA Fisheries a désigné le stock de bélugas de Cook Inlet comme appauvri au titre de la loi sur la protection des mammifères marins.',
        },
        source: depleted,
      },
      {
        year: 2008,
        dateLabel: {
          en: 'October 2008',
          nl: 'oktober 2008',
          es: 'octubre de 2008',
          fr: 'octobre 2008',
        },
        text: {
          en: 'The Cook Inlet beluga was listed as endangered under the U.S. Endangered Species Act.',
          nl: 'De beloega van Cook Inlet werd als bedreigd opgenomen onder de Amerikaanse Endangered Species Act.',
          es: 'La beluga de Cook Inlet fue incluida como especie en peligro según la Ley de Especies en Peligro de Estados Unidos.',
          fr: 'Le béluga de Cook Inlet a été inscrit comme espèce en danger au titre de la loi américaine sur les espèces menacées.',
        },
        source: esaListing,
      },
      {
        year: 2011,
        text: {
          en: 'Critical habitat was designated in Cook Inlet for this population.',
          nl: 'Voor deze populatie werd kritisch leefgebied in Cook Inlet aangewezen.',
          es: 'Se designó hábitat crítico en Cook Inlet para esta población.',
          fr: 'Un habitat essentiel a été désigné dans Cook Inlet pour cette population.',
        },
        source: criticalHabitat,
      },
      {
        year: 2022,
        text: {
          en: 'The survey count was 381 whales. NOAA’s official figure, an average of recent surveys, was 331.',
          nl: 'De telling kwam uit op 381 walvissen. Het officiële cijfer van NOAA, een gemiddelde van recente tellingen, was 331.',
          es: 'El recuento del censo fue de 381 ballenas. La cifra oficial de NOAA, un promedio de censos recientes, fue de 331.',
          fr: 'Le relevé a donné 381 animaux. Le chiffre officiel de la NOAA, une moyenne des relevés récents, était de 331.',
        },
        source: goetz2023,
      },
      {
        year: 2026,
        dateLabel: {
          en: 'December 2026',
          nl: 'december 2026',
          es: 'diciembre de 2026',
          fr: 'décembre 2026',
        },
        text: {
          en: 'A new aerial survey estimated 371 belugas in Cook Inlet.',
          nl: 'Een nieuwe vliegtuigtelling schatte 371 beloega’s in Cook Inlet.',
          es: 'Un nuevo censo aéreo estimó 371 belugas en Cook Inlet.',
          fr: 'Un nouveau relevé aérien a estimé 371 bélugas dans Cook Inlet.',
        },
        source: goetz2026,
      },
    ],
  },
};
