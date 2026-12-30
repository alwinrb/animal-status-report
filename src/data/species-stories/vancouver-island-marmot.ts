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
              divergence: {
                en: 'Split about 2.6 million years ago',
                nl: 'Afgesplitst ongeveer 2,6 miljoen jaar geleden',
                es: 'Separada hace unos 2,6 millones de años',
                fr: 'Séparée il y a environ 2,6 millions d’années',
              },
            },
            {
              id: 'caligata-vancouverensis',
              name: {
                en: 'Hoary and Vancouver Island marmots',
                nl: 'Grijze marmot en Vancouvermarmot',
                es: 'Marmota canosa y marmota de Vancouver',
                fr: 'Marmotte givrée et marmotte de l’île de Vancouver',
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
                  divergence: {
                    en: 'Split about 0.4–1.2 million years ago',
                    nl: 'Afgesplitst ongeveer 0,4–1,2 miljoen jaar geleden',
                    es: 'Separada hace unos 0,4–1,2 millones de años',
                    fr: 'Séparée il y a environ 0,4–1,2 million d’années',
                  },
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
    counted: {
      en: 'These figures are wild marmots reported by the Marmot Recovery Foundation. They are observed or estimated field counts, not a census of every animal, and some years are approximate. The 2018 and 2019 values are mean counts. Captive marmots are not included.',
      nl: 'Deze cijfers zijn wilde marmotten zoals gemeld door de Marmot Recovery Foundation. Het zijn waargenomen of geschatte veldtellingen, geen telling van elk dier, en sommige jaren zijn bij benadering. De waarden voor 2018 en 2019 zijn gemiddelde tellingen. Marmotten in gevangenschap tellen niet mee.',
      es: 'Estas cifras son marmotas en libertad comunicadas por la Marmot Recovery Foundation. Son recuentos de campo observados o estimados, no un censo de cada animal, y algunos años son aproximados. Los valores de 2018 y 2019 son recuentos medios. No se incluyen las marmotas en cautividad.',
      fr: 'Ces chiffres concernent les marmottes sauvages signalées par la Marmot Recovery Foundation. Ce sont des dénombrements de terrain observés ou estimés, pas un recensement de chaque animal, et certaines années sont approximatives. Les valeurs de 2018 et 2019 sont des dénombrements moyens. Les marmottes en captivité ne sont pas comprises.',
    },
    note: {
      en: 'The Foundation’s current-status page later gave 427 marmots going into the winter of 2025–2026. This chart uses the 2025 annual-report count of 420 so the series stays with one published field season. News reports in December 2026 cited 428 wild marmots; that figure is not plotted here because it had not yet appeared in a Foundation annual report.',
      nl: 'De pagina over de huidige status van de stichting noemde later 427 marmotten bij de start van de winter 2025–2026. Deze grafiek gebruikt de telling van 420 uit het jaarverslag 2025, zodat de reeks bij één gepubliceerd veldseizoen blijft. Nieuwsberichten in december 2026 noemden 428 wilde marmotten; dat cijfer staat hier niet in de grafiek, omdat het nog niet in een jaarverslag van de stichting was verschenen.',
      es: 'La página de estado actual de la fundación indicó después 427 marmotas al entrar en el invierno de 2025–2026. Este gráfico usa el recuento de 420 del informe anual de 2025 para mantener la serie en una temporada de campo publicada. Informes de prensa de diciembre de 2026 citaron 428 marmotas en libertad; esa cifra no se representa aquí porque aún no figuraba en un informe anual de la fundación.',
      fr: 'La page de statut actuel de la fondation a ensuite indiqué 427 marmottes à l’entrée de l’hiver 2025–2026. Ce graphique utilise le dénombrement de 420 du rapport annuel 2025, afin que la série reste celle d’une saison de terrain publiée. Des articles de décembre 2026 ont cité 428 marmottes sauvages ; ce chiffre n’est pas tracé ici, car il n’était pas encore paru dans un rapport annuel de la fondation.',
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
          en: 'The Marmot Recovery Foundation timeline gives a total population of 190.',
          nl: 'De tijdlijn van de Marmot Recovery Foundation vermeldt een totale populatie van 190 dieren.',
          es: 'La cronología de la Marmot Recovery Foundation indica una población total de 190.',
          fr: 'La chronologie de la Marmot Recovery Foundation indique une population totale de 190 individus.',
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
          en: 'Our Status Report covers the 2026 breeding season and later field reports of the wild count.',
          nl: 'Ons statusrapport behandelt het broedseizoen van 2026 en latere veldberichten over de wilde telling.',
          es: 'Nuestro informe de estado trata la temporada de cría de 2026 y los recuentos de campo posteriores.',
          fr: 'Notre rapport de statut porte sur la saison de reproduction 2026 et les dénombrements de terrain publiés ensuite.',
        },
        reportSlug: 'vancouver-island-marmot-108-wild-pups-2026',
      },
    ],
  },
};
