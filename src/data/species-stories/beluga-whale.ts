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
  shortLabel: 'Hobbs et al. 2015',
};

const goetz2023 = {
  title: 'Abundance of belugas in Cook Inlet, Alaska, June 2021 and June 2022',
  url: 'https://www.fisheries.noaa.gov/s3/2023-06/PR2023-03.pdf',
  publisher: 'Goetz et al., AFSC Processed Report 2023-03, NOAA Fisheries',
  shortLabel: 'Goetz et al. 2023',
};

const goetz2026 = {
  title: 'Transitioning to line-transect distance sampling: updated abundance and trend estimates for endangered Cook Inlet beluga whales',
  url: 'https://doi.org/10.1002/jwmg.70324',
  publisher: 'Goetz et al., Journal of Wildlife Management (2026)',
  shortLabel: 'Goetz et al. 2026',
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

const hobbsEstimate = {
  en: 'NMFS estimate',
  nl: 'NMFS-schatting',
  es: 'estimación del NMFS',
  fr: 'estimation du NMFS',
};

const pointEstimate = {
  en: 'point estimate',
  nl: 'puntschatting',
  es: 'estimación puntual',
  fr: 'estimation ponctuelle',
};

const lineTransect = {
  en: 'line-transect estimate',
  nl: 'lijntransect-schatting',
  es: 'estimación por transectos lineales',
  fr: 'estimation par transect linéaire',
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
      en: 'Open Tree of Life places the beluga and narwhal together in the family Monodontidae. The split date is an approximate molecular estimate: McGowen and colleagues (2009) dated the family at about 6.3 million years, with a wide uncertainty range.',
      nl: 'Open Tree of Life plaatst de beloega en de narwal samen in de familie Monodontidae. De splitstijd is een benaderende moleculaire schatting: McGowen en collega’s (2009) dateerden de familie op ongeveer 6,3 miljoen jaar, met een ruime onzekerheidsmarge.',
      es: 'Open Tree of Life sitúa a la beluga y al narval juntos en la familia Monodontidae. La fecha de separación es una estimación molecular aproximada: McGowen y colegas (2009) dataron la familia en unos 6,3 millones de años, con un amplio margen de incertidumbre.',
      fr: 'Open Tree of Life place le béluga et le narval ensemble dans la famille des Monodontidae. La date de séparation est une estimation moléculaire approximative : McGowen et ses collègues (2009) ont daté la famille à environ 6,3 millions d’années, avec une large marge d’incertitude.',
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
          divergence: {
            en: 'Split about 6 million years ago',
            nl: 'Afgesplitst ongeveer 6 miljoen jaar geleden',
            es: 'Separadas hace unos 6 millones de años',
            fr: 'Séparés il y a environ 6 millions d’années',
          },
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
    counted: {
      en: 'This chart is only the Cook Inlet population in Alaska, not belugas worldwide. NOAA Fisheries estimates abundance from aerial surveys, correcting for whales that are underwater or missed. An earlier Alaska survey estimated about 1,300 whales in 1979; that figure used a different method and is noted in the timeline, not plotted here. Survey methods also changed later, including a new line-transect survey in 2025.',
      nl: 'Deze grafiek gaat alleen over de populatie in Cook Inlet in Alaska, niet over beloega’s wereldwijd. NOAA Fisheries schat de aantallen met vliegtuigtellingen, gecorrigeerd voor dieren die onder water zijn of gemist worden. Een eerdere telling in Alaska schatte in 1979 ongeveer 1.300 dieren; dat cijfer gebruikte een andere methode en staat in de tijdlijn, niet in deze grafiek. De telmethoden veranderden later opnieuw, waaronder een nieuwe lijntransecttelling in 2025.',
      es: 'Este gráfico muestra solo la población de Cook Inlet, en Alaska, no las belugas de todo el mundo. NOAA Fisheries estima la abundancia con censos aéreos, corrigiendo las ballenas que están bajo el agua o que no se ven. Un censo anterior de Alaska estimó unas 1.300 ballenas en 1979; esa cifra usó otro método y se menciona en la cronología, no en este gráfico. Los métodos de censo también cambiaron después, incluido un nuevo censo por transectos lineales en 2025.',
      fr: 'Ce graphique ne concerne que la population de Cook Inlet, en Alaska, et non les bélugas du monde entier. NOAA Fisheries estime l’abondance par des survols aériens, en corrigeant les animaux sous l’eau ou manqués. Un relevé antérieur de l’Alaska a estimé environ 1 300 animaux en 1979 ; ce chiffre reposait sur une autre méthode et figure dans la chronologie, pas sur ce graphique. Les méthodes ont encore changé ensuite, dont un nouveau relevé par transect linéaire en 2025.',
    },
    note: {
      en: 'From 1994 to 2003 the points are revised NMFS abundance estimates. From 2004 to 2022 they are Bayesian point estimates. The imprecise 2021 survey is left out. NOAA’s official “best” estimate for 2022, a weighted average, was 331 whales. The 2025 point is a line-transect estimate of 371, so it should not be read as a simple continuation of the earlier series.',
      nl: 'Van 1994 tot 2003 zijn de punten herziene NMFS-aantalschattingen. Van 2004 tot 2022 zijn het Bayesiaanse puntschattingen. De onnauwkeurige telling van 2021 is weggelaten. De officiële “beste” schatting van NOAA voor 2022, een gewogen gemiddelde, was 331 dieren. Het punt voor 2025 is een lijntransect-schatting van 371 en moet dus niet als een eenvoudig vervolg van de eerdere reeks worden gelezen.',
      es: 'De 1994 a 2003 los puntos son estimaciones de abundancia revisadas del NMFS. De 2004 a 2022 son estimaciones puntuales bayesianas. Se omite el censo impreciso de 2021. La estimación “mejor” oficial de NOAA para 2022, un promedio ponderado, fue de 331 ballenas. El punto de 2025 es una estimación por transectos lineales de 371, así que no debe leerse como una continuación simple de la serie anterior.',
      fr: 'De 1994 à 2003, les points sont des estimations d’abondance révisées du NMFS. De 2004 à 2022, ce sont des estimations ponctuelles bayésiennes. Le relevé imprécis de 2021 est omis. La « meilleure » estimation officielle de la NOAA pour 2022, une moyenne pondérée, était de 331 animaux. Le point de 2025 est une estimation par transect linéaire de 371 : il ne faut donc pas le lire comme une simple suite de la série précédente.',
    },
    unit: {
      en: 'whales',
      nl: 'walvissen',
      es: 'ballenas',
      fr: 'baleines',
    },
    points: [
      { year: 1994, value: 653, qualifier: hobbsEstimate, source: hobbs2015 },
      { year: 1995, value: 491, qualifier: hobbsEstimate, source: hobbs2015 },
      { year: 1996, value: 594, qualifier: hobbsEstimate, source: hobbs2015 },
      { year: 1997, value: 440, qualifier: hobbsEstimate, source: hobbs2015 },
      { year: 1998, value: 347, qualifier: hobbsEstimate, source: hobbs2015 },
      { year: 1999, value: 367, qualifier: hobbsEstimate, source: hobbs2015 },
      { year: 2000, value: 435, qualifier: hobbsEstimate, source: hobbs2015 },
      { year: 2001, value: 386, qualifier: hobbsEstimate, source: hobbs2015 },
      { year: 2002, value: 313, qualifier: hobbsEstimate, source: hobbs2015 },
      { year: 2003, value: 357, qualifier: hobbsEstimate, source: hobbs2015 },
      { year: 2004, value: 238, qualifier: pointEstimate, source: goetz2023 },
      { year: 2005, value: 285, qualifier: pointEstimate, source: goetz2023 },
      { year: 2006, value: 268, qualifier: pointEstimate, source: goetz2023 },
      { year: 2007, value: 358, qualifier: pointEstimate, source: goetz2023 },
      { year: 2008, value: 283, qualifier: pointEstimate, source: goetz2023 },
      { year: 2009, value: 342, qualifier: pointEstimate, source: goetz2023 },
      { year: 2010, value: 415, qualifier: pointEstimate, source: goetz2023 },
      { year: 2012, value: 336, qualifier: pointEstimate, source: goetz2023 },
      { year: 2014, value: 379, qualifier: pointEstimate, source: goetz2023 },
      { year: 2016, value: 247, qualifier: pointEstimate, source: goetz2023 },
      { year: 2018, value: 269, qualifier: pointEstimate, source: goetz2023 },
      { year: 2022, value: 381, qualifier: pointEstimate, source: goetz2023 },
      { year: 2025, value: 371, qualifier: lineTransect, source: goetz2026 },
    ],
  },
  timeline: {
    events: [
      {
        year: 1979,
        text: {
          en: 'NOAA Fisheries reports that an Alaska survey estimated about 1,300 Cook Inlet belugas, the highest historical figure it cites.',
          nl: 'NOAA Fisheries meldt dat een telling in Alaska ongeveer 1.300 beloega’s in Cook Inlet schatte, het hoogste historische cijfer dat de dienst noemt.',
          es: 'NOAA Fisheries indica que un censo de Alaska estimó unas 1.300 belugas en Cook Inlet, la cifra histórica más alta que cita.',
          fr: 'NOAA Fisheries indique qu’un relevé de l’Alaska a estimé environ 1 300 bélugas dans Cook Inlet, le chiffre historique le plus élevé qu’elle cite.',
        },
        source: noaaSpecies,
      },
      {
        year: 1994,
        text: {
          en: 'Regular NMFS aerial surveys began. The revised abundance estimate for that year was 653 whales.',
          nl: 'De regelmatige vliegtuigtellingen van NMFS begonnen. De herziene aantalschatting voor dat jaar was 653 walvissen.',
          es: 'Comenzaron los censos aéreos regulares del NMFS. La estimación de abundancia revisada de ese año fue de 653 ballenas.',
          fr: 'Les survols réguliers du NMFS ont commencé. L’estimation d’abondance révisée pour cette année était de 653 animaux.',
        },
        source: hobbs2015,
      },
      {
        year: 1998,
        text: {
          en: 'The revised abundance estimate fell to 347 whales after a steep decline in the mid-1990s.',
          nl: 'De herziene aantalschatting zakte naar 347 walvissen na een steile achteruitgang midden jaren negentig.',
          es: 'La estimación de abundancia revisada bajó a 347 ballenas tras un fuerte descenso a mediados de los años noventa.',
          fr: 'L’estimation d’abondance révisée est tombée à 347 animaux après un fort déclin au milieu des années 1990.',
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
          en: 'NOAA’s best abundance estimate was 331 whales, after a point estimate of 381 for that year’s survey.',
          nl: 'De beste aantalschatting van NOAA was 331 walvissen, na een puntschatting van 381 voor de telling van dat jaar.',
          es: 'La mejor estimación de abundancia de NOAA fue de 331 ballenas, tras una estimación puntual de 381 para el censo de ese año.',
          fr: 'La meilleure estimation d’abondance de la NOAA était de 331 animaux, après une estimation ponctuelle de 381 pour le relevé de cette année-là.',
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
          en: 'A published analysis of the 2025 line-transect survey estimated 371 Cook Inlet belugas.',
          nl: 'Een gepubliceerde analyse van de lijntransecttelling van 2025 schatte 371 beloega’s in Cook Inlet.',
          es: 'Un análisis publicado del censo por transectos lineales de 2025 estimó 371 belugas en Cook Inlet.',
          fr: 'Une analyse publiée du relevé par transect linéaire de 2025 a estimé 371 bélugas dans Cook Inlet.',
        },
        source: goetz2026,
      },
    ],
  },
};
