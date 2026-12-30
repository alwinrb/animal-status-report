import type { SpeciesStory } from '../../lib/species-story';

const mrfTimeline = {
  title: 'Timeline',
  url: 'https://marmots.org/timeline/',
  publisher: 'Marmot Recovery Foundation',
  shortLabel: 'Marmot Recovery Foundation',
};

const mrf2019 = {
  title: '2019 Annual Report',
  url: 'https://www.marmots.org/attachments/2019_MRF_Annual_Report.pdf',
  publisher: 'Marmot Recovery Foundation',
  shortLabel: 'Marmot Recovery Foundation',
};

const mrf2020 = {
  title: '2020 Annual Report',
  url: 'https://www.marmots.org/attachments/2020_MRF_Annual_Report.pdf',
  publisher: 'Marmot Recovery Foundation',
  shortLabel: 'Marmot Recovery Foundation',
};

const mrf2021 = {
  title: '2021 Annual Report',
  url: 'https://marmots.org/attachments/2021-MRF-Final-Report_Mar15.pdf',
  publisher: 'Marmot Recovery Foundation',
  shortLabel: 'Marmot Recovery Foundation',
};

const mrf2022 = {
  title: '2022 Annual Report',
  url: 'https://marmots.org/wp-content/uploads/2023/02/FINAL-2022-MRF-Annual-Report-Feb-27-web.pdf',
  publisher: 'Marmot Recovery Foundation',
  shortLabel: 'Marmot Recovery Foundation',
};

const mrf2023 = {
  title: '2023 Annual Report',
  url: 'https://marmots.org/wp-content/uploads/2024/01/FINAL-WEB-2023-MRF-Annual-Report-1.pdf',
  publisher: 'Marmot Recovery Foundation',
  shortLabel: 'Marmot Recovery Foundation',
};

const mrf2024 = {
  title: '2024 Annual Report',
  url: 'https://marmots.org/wp-content/uploads/2025/02/FINAL-web-2024-MRF-Annual-Report.pdf',
  publisher: 'Marmot Recovery Foundation',
  shortLabel: 'Marmot Recovery Foundation',
};

const mrf2025 = {
  title: '2025 Annual Report',
  url: 'https://marmots.org/wp-content/uploads/2026/02/2025-MRF-Annual-Report-Final-web.pdf',
  publisher: 'Marmot Recovery Foundation',
  shortLabel: 'Marmot Recovery Foundation',
};

const chek2026 = {
  title: 'Vancouver Island marmots welcome 108 wild-born pups in second-best breeding year on record',
  url: 'https://cheknews.ca/vancouver-island-marmots-welcome-108-wild-born-pups-in-second-best-breeding-year-on-record-1370611/',
  publisher: 'CHEK News, reporting the Marmot Recovery Foundation (20 December 2026)',
  shortLabel: 'CHEK News 2026',
};

const preliminary = {
  en: 'preliminary',
  nl: 'voorlopig',
  es: 'preliminar',
  fr: 'provisoire',
};

const about = {
  en: 'about',
  nl: 'ongeveer',
  es: 'unos',
  fr: 'environ',
};

const meanCount = {
  en: 'mean count',
  nl: 'gemiddelde telling',
  es: 'recuento medio',
  fr: 'dénombrement moyen',
};

const estimated = {
  en: 'estimated',
  nl: 'geschat',
  es: 'estimado',
  fr: 'estimé',
};

export const vancouverIslandMarmotStory: SpeciesStory = {
  slug: 'vancouver-island-marmot',
  lead: {
    en: 'Where this marmot sits among its relatives, how the wild count has changed, and the moments that shaped its recovery.',
    nl: 'Waar deze marmot tussen zijn verwanten staat, hoe de wilde telling is veranderd, en de momenten die het herstel hebben bepaald.',
    es: 'Dónde se sitúa esta marmota entre sus parientes, cómo ha cambiado el recuento en libertad y los momentos que marcaron su recuperación.',
    fr: 'Où se place cette marmotte parmi ses proches, comment le dénombrement sauvage a évolué, et les moments qui ont marqué son rétablissement.',
  },
  familyTree: {
    insight: {
      en: 'The Vancouver Island marmot is a very young species. Genetic studies place its split from the hoary marmot of the mainland at only about 0.4 to 1.2 million years ago, yet it already has its own chocolate-brown coat and lives nowhere else.',
      nl: 'De Vancouvermarmot is een heel jonge soort. Genetisch onderzoek plaatst de splitsing met de grijze marmot van het vasteland op slechts ongeveer 0,4 tot 1,2 miljoen jaar geleden, en toch heeft hij al een eigen chocoladebruine vacht en komt hij nergens anders voor.',
      es: 'La marmota de Vancouver es una especie muy joven. Los estudios genéticos sitúan su separación de la marmota canosa del continente hace solo unos 0,4 a 1,2 millones de años, y sin embargo ya tiene su propio pelaje marrón chocolate y no vive en ningún otro lugar.',
      fr: 'La marmotte de l’île de Vancouver est une espèce très jeune. Les études génétiques placent sa séparation d’avec la marmotte givrée du continent à seulement environ 0,4 à 1,2 million d’années, et pourtant elle a déjà son propre pelage brun chocolat et ne vit nulle part ailleurs.',
    },
    note: {
      en: 'Branching follows Steppan and colleagues (2011). Open Tree of Life places all four species in the marmot genus; its current synthetic tree groups the Vancouver Island marmot with the Olympic marmot, while later field studies still treat the hoary marmot as the closest living relative. Divergence times are approximate.',
      nl: 'De vertakking volgt Steppan en collega’s (2011). Open Tree of Life plaatst alle vier de soorten in het marmottengeslacht; de huidige synthetische boom groepeert de Vancouvermarmot met de olympische marmot, terwijl later veldonderzoek de grijze marmot nog steeds als naaste levende verwant beschouwt. De splitstijden zijn bij benadering.',
      es: 'La ramificación sigue a Steppan y colegas (2011). Open Tree of Life sitúa a las cuatro especies en el género de las marmotas; su árbol sintético actual agrupa a la marmota de Vancouver con la marmota olímpica, mientras que estudios de campo posteriores siguen tratando a la marmota canosa como el pariente vivo más cercano. Los tiempos de divergencia son aproximados.',
      fr: 'La ramification suit Steppan et ses collègues (2011). Open Tree of Life place les quatre espèces dans le genre des marmottes ; son arbre synthétique actuel regroupe la marmotte de l’île de Vancouver avec la marmotte olympique, tandis que des études de terrain plus récentes traitent encore la marmotte givrée comme le plus proche parent vivant. Les dates de divergence sont approximatives.',
    },
    root: {
      id: 'petromarmota',
      name: {
        en: 'Western North American marmots',
        nl: 'Marmotten van westelijk Noord-Amerika',
        es: 'Marmotas del oeste de Norteamérica',
        fr: 'Marmottes de l’ouest de l’Amérique du Nord',
      },
      scientificName: 'Marmota',
      children: [
        {
          id: 'flaviventris',
          name: {
            en: 'Yellow-bellied marmot',
            nl: 'Geelbuikmarmot',
            es: 'Marmota de vientre amarillo',
            fr: 'Marmotte à ventre jaune',
          },
          scientificName: 'Marmota flaviventris',
        },
        {
          id: 'pnw',
          name: {
            en: 'Pacific Northwest marmots',
            nl: 'Marmotten van de Pacifische noordwestkust',
            es: 'Marmotas del noroeste del Pacífico',
            fr: 'Marmottes du Nord-Ouest Pacifique',
          },
          splitLabel: {
            en: 'About 2.6 million years ago',
            nl: 'Ongeveer 2,6 miljoen jaar geleden',
            es: 'Hace unos 2,6 millones de años',
            fr: 'Il y a environ 2,6 millions d’années',
          },
          children: [
            {
              id: 'olympus',
              name: {
                en: 'Olympic marmot',
                nl: 'Olympische marmot',
                es: 'Marmota olímpica',
                fr: 'Marmotte olympique',
              },
              scientificName: 'Marmota olympus',
            },
            {
              id: 'caligata-vancouverensis',
              name: {
                en: 'Hoary and Vancouver Island marmots',
                nl: 'Grijze marmot en Vancouvermarmot',
                es: 'Marmota canosa y marmota de Vancouver',
                fr: 'Marmotte givrée et marmotte de l’île de Vancouver',
              },
              splitLabel: {
                en: 'About 0.4–1.2 million years ago',
                nl: 'Ongeveer 0,4–1,2 miljoen jaar geleden',
                es: 'Hace unos 0,4–1,2 millones de años',
                fr: 'Il y a environ 0,4–1,2 million d’années',
              },
              children: [
                {
                  id: 'caligata',
                  name: {
                    en: 'Hoary marmot',
                    nl: 'Grijze marmot',
                    es: 'Marmota canosa',
                    fr: 'Marmotte givrée',
                  },
                  scientificName: 'Marmota caligata',
                },
                {
                  id: 'vancouverensis',
                  name: {
                    en: 'Vancouver Island marmot',
                    nl: 'Vancouvermarmot',
                    es: 'Marmota de Vancouver',
                    fr: 'Marmotte de l’île de Vancouver',
                  },
                  scientificName: 'Marmota vancouverensis',
                  slug: 'vancouver-island-marmot',
                  current: true,
                },
              ],
            },
          ],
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
        title: 'Molecular data resolve placement of the Olympic marmot and estimate dates of trans-Beringian interchange',
        url: 'https://doi.org/10.1644/10-MAMM-A-272.1',
        publisher: 'Steppan et al., Journal of Mammalogy (2011)',
      },
      {
        title: 'COSEWIC assessment and status report on the Vancouver Island Marmot in Canada, 2019',
        url: 'https://www.canada.ca/en/environment-climate-change/services/species-risk-public-registry/cosewic-assessments-status-reports/vancouver-island-marmot-2019.html',
        publisher: 'COSEWIC',
      },
    ],
  },
  population: {
    heading: {
      en: 'Wild Vancouver Island marmots',
      nl: 'Wilde Vancouvermarmotten',
      es: 'Marmotas de Vancouver en libertad',
      fr: 'Marmottes de l’île de Vancouver à l’état sauvage',
    },
    trend: {
      en: 'Wild numbers fell to 22 marmots in 2003, then climbed back above 400.',
      nl: 'Het aantal in het wild zakte in 2003 naar 22 marmotten en klom daarna weer boven de 400.',
      es: 'El número en libertad bajó a 22 marmotas en 2003 y luego volvió a superar las 400.',
      fr: 'Le nombre à l’état sauvage est tombé à 22 marmottes en 2003, puis a de nouveau dépassé 400.',
    },
    counted: {
      en: 'The chart shows wild Vancouver Island marmots counted by the Marmot Recovery Foundation. Some animals are missed each year, and captive marmots are not included. A dashed line marks a gap of several years between counts.',
      nl: 'De grafiek toont wilde Vancouvermarmotten die de Marmot Recovery Foundation heeft geteld. Elk jaar worden er dieren gemist, en marmotten in gevangenschap tellen niet mee. Een stippellijn markeert een gat van meerdere jaren tussen tellingen.',
      es: 'El gráfico muestra marmotas de Vancouver en libertad contadas por la Marmot Recovery Foundation. Cada año se escapan algunos animales, y no se incluyen las marmotas en cautividad. Una línea discontinua marca un hueco de varios años entre recuentos.',
      fr: 'Le graphique montre les marmottes de l’île de Vancouver à l’état sauvage dénombrées par la Marmot Recovery Foundation. Certains animaux échappent au comptage chaque année, et les marmottes en captivité ne sont pas comprises. Une ligne pointillée marque un écart de plusieurs années entre deux dénombrements.',
    },
    note: {
      en: 'The 2018 and 2019 figures are average counts. Several later years are approximate. The Foundation’s status page later gave 427 marmots going into the winter of 2025–2026; the chart keeps the 2025 annual-report count of about 420. The 2026 figure of 428 is preliminary: CHEK News reported it from the Foundation on 20 December 2026, and it is not yet in an annual report.',
      nl: 'De cijfers voor 2018 en 2019 zijn gemiddelde tellingen. Latere jaren zijn vaak bij benadering. De statuspagina van de stichting noemde later 427 marmotten bij de start van de winter 2025–2026; de grafiek houdt de telling van ongeveer 420 uit het jaarverslag 2025 aan. Het cijfer 428 voor 2026 is voorlopig: CHEK News meldde het op 20 december 2026 op gezag van de stichting, en het staat nog niet in een jaarverslag.',
      es: 'Las cifras de 2018 y 2019 son recuentos medios. Varios años posteriores son aproximados. La página de estado de la fundación indicó después 427 marmotas al entrar en el invierno de 2025–2026; el gráfico mantiene el recuento de unas 420 del informe anual de 2025. La cifra de 428 en 2026 es preliminar: CHEK News la publicó el 20 de diciembre de 2026 a partir de la fundación, y aún no figura en un informe anual.',
      fr: 'Les chiffres de 2018 et 2019 sont des dénombrements moyens. Plusieurs années suivantes sont approximatives. La page de statut de la fondation a ensuite indiqué 427 marmottes à l’entrée de l’hiver 2025–2026 ; le graphique garde le dénombrement d’environ 420 du rapport annuel 2025. Le chiffre de 428 en 2026 est provisoire : CHEK News l’a rapporté le 20 décembre 2026 d’après la fondation, et il ne figure pas encore dans un rapport annuel.',
    },
    unit: {
      en: 'marmots',
      nl: 'marmotten',
      es: 'marmotas',
      fr: 'marmottes',
    },
    points: [
      { year: 1990, value: 190, source: mrfTimeline },
      { year: 2003, value: 22, source: mrf2025 },
      { year: 2012, value: 375, qualifier: estimated, source: mrf2024 },
      { year: 2018, value: 167, qualifier: meanCount, source: mrf2019 },
      { year: 2019, value: 196, qualifier: meanCount, source: mrf2019 },
      { year: 2020, value: 200, qualifier: about, source: mrf2020 },
      { year: 2021, value: 258, qualifier: about, source: mrf2021 },
      { year: 2022, value: 204, qualifier: about, source: mrf2022 },
      { year: 2023, value: 303, qualifier: about, source: mrf2023 },
      { year: 2024, value: 381, qualifier: about, source: mrf2024 },
      { year: 2025, value: 420, qualifier: about, source: mrf2025 },
      { year: 2026, value: 428, qualifier: preliminary, source: chek2026, preliminary: true },
    ],
  },
  timeline: {
    events: [
      {
        year: 1978,
        dateLabel: {
          en: 'April 1978',
          nl: 'april 1978',
          es: 'abril de 1978',
          fr: 'avril 1978',
        },
        text: {
          en: 'COSEWIC first designated the Vancouver Island marmot Endangered in Canada.',
          nl: 'COSEWIC wees de Vancouvermarmot in Canada voor het eerst aan als bedreigd.',
          es: 'El COSEWIC designó por primera vez a la marmota de Vancouver como especie en peligro en Canadá.',
          fr: 'Le COSEPAC a désigné pour la première fois la marmotte de l’île de Vancouver comme espèce en voie de disparition au Canada.',
        },
        source: {
          title: 'COSEWIC assessment and status report, 2019',
          url: 'https://www.canada.ca/en/environment-climate-change/services/species-risk-public-registry/cosewic-assessments-status-reports/vancouver-island-marmot-2019.html',
          publisher: 'COSEWIC',
        },
      },
      {
        year: 1990,
        text: {
          en: 'The wild population stood at 190 marmots.',
          nl: 'De wilde populatie telde 190 marmotten.',
          es: 'La población en libertad era de 190 marmotas.',
          fr: 'La population sauvage comptait 190 marmottes.',
        },
        source: mrfTimeline,
      },
      {
        year: 1997,
        text: {
          en: 'The first wild marmots were sent to the Toronto Zoo to begin captive breeding.',
          nl: 'De eerste wilde marmotten gingen naar de dierentuin van Toronto om de fok in gevangenschap te starten.',
          es: 'Las primeras marmotas silvestres se enviaron al zoo de Toronto para iniciar la cría en cautividad.',
          fr: 'Les premières marmottes sauvages ont été envoyées au zoo de Toronto pour lancer l’élevage en captivité.',
        },
        source: mrfTimeline,
      },
      {
        year: 2003,
        text: {
          en: 'Only 22 marmots could be located in the wild, and the first captive-bred animals were released.',
          nl: 'Er konden nog maar 22 marmotten in het wild worden gevonden, en de eerste in gevangenschap geboren dieren werden uitgezet.',
          es: 'Solo se pudieron localizar 22 marmotas en libertad, y se liberaron los primeros animales nacidos en cautividad.',
          fr: 'Seules 22 marmottes ont pu être localisées à l’état sauvage, et les premiers animaux nés en captivité ont été relâchés.',
        },
        source: mrf2025,
      },
      {
        year: 2012,
        text: {
          en: 'After a decade of releases, the wild population was estimated at 375 marmots at 25 sites.',
          nl: 'Na tien jaar uitzettingen werd de wilde populatie geschat op 375 marmotten op 25 locaties.',
          es: 'Tras una década de liberaciones, la población silvestre se estimó en 375 marmotas en 25 lugares.',
          fr: 'Après dix ans de lâchers, la population sauvage était estimée à 375 marmottes sur 25 sites.',
        },
        source: mrf2024,
      },
      {
        year: 2025,
        text: {
          en: 'About 420 marmots were counted in the wild, the highest field count in the Foundation’s annual reports.',
          nl: 'Er werden ongeveer 420 marmotten in het wild geteld, de hoogste veldtelling in de jaarverslagen van de stichting.',
          es: 'Se contaron unas 420 marmotas en libertad, el recuento de campo más alto en los informes anuales de la fundación.',
          fr: 'Environ 420 marmottes ont été dénombrées à l’état sauvage, le plus haut décompte de terrain dans les rapports annuels de la fondation.',
        },
        source: mrf2025,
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
          en: 'News reports put the wild count at 428 marmots, a preliminary figure from the recovery foundation.',
          nl: 'Nieuwsberichten zetten de wilde telling op 428 marmotten, een voorlopig cijfer van de herstelstichting.',
          es: 'Los medios situaron el recuento en libertad en 428 marmotas, una cifra preliminar de la fundación de recuperación.',
          fr: 'Les médias ont fait état de 428 marmottes sauvages, un chiffre provisoire de la fondation de rétablissement.',
        },
        reportSlug: 'vancouver-island-marmot-108-wild-pups-2026',
        source: chek2026,
      },
    ],
  },
};
