/**
 * Szenen-Konfiguration für Start und Teile 0–5.
 * Default-Hintergrund: ein Bild für alle Teile; später pro Teil eigenes Bild möglich.
 */

export const SCENES = [
  {
    id: -1,
    name: 'Start',
    backgroundImage: '/backgrounds/WelcomeDesktop.jpg',
    backgroundImageMobile: '/backgrounds/WelcomeNew.jpg',
    backgroundPlaceholder: 'linear-gradient(180deg, #dff2ff 0%, #f7fcff 100%)',
    characters: [],
    speechBubbles: [],
    interaction: null,
  },
  {
    id: 0,
    name: 'Einführung',
    backgroundImage: '/backgrounds/City.png',
    backgroundImageMobile: '/backgrounds/City.png',
    backgroundPlaceholder: 'linear-gradient(180deg, #dff2ff 0%, #f7fcff 100%)',
    characters: [],
    speechBubbles: [],
    interaction: null,
  },
  {
    id: 1,
    name: 'Außenansicht & Einstieg',
    backgroundImage: '/backgrounds/NewMediaLabsEntry.jpg',
    backgroundImageMobile: '/backgrounds/NewMediaLabsEntry.jpg',
    backgroundPlaceholder:
      'linear-gradient(160deg, #87CEEB 0%, #B0E0E6 50%, #E0F4FF 100%)',
    characters: [
      {
        id: 'clara',
        name: 'Klara Blick',
        avatarUrl: null,
        position: { x: '18%', y: '62%' },
        align: 'left',
      },
      {
        id: 'uwe',
        name: 'Uwe-R. Sicht',
        avatarUrl: null,
        position: { x: '72%', y: '62%' },
        align: 'right',
      },
    ],
    speechBubbles: [
      {
        characterId: 'uwe',
        speakerName: 'Uwe-R. Sicht',
        text: 'Ah. Du musst fürs Sommerpraktikum hier sein.\n\nIch bin Uwe-R. Sicht. Ich beobachte, was zwischen den Zeilen passiert.',
        anchor: 'right',
      },
      {
        characterId: 'clara',
        speakerName: 'Klara Blick',
        text: 'Und ich bin Klara Blick. Ich prüfe, was davon am Ende wirklich stimmt.',
        anchor: 'left',
      },
      {
        characterId: 'clara',
        speakerName: 'Klara Blick',
        text: 'Wir haben schon auf Verstärkung gehofft! \n\nTikTalk produziert schneller Debatten, als wir Kaffee kochen können.',
        anchor: 'left',
      },
    ],
    interaction: {
      options: [
        {
          id: 'workload',
          label: 'Das klingt nach viel Arbeit.',
          nextStep: 1,
        },
        {
          id: 'coffee',
          label: 'Ich hoffe, es gibt wenigstens guten Kaffee.',
          nextStep: 1,
        },
      ],
    },
  },
  {
    id: 2,
    name: 'Keller – Erste Fallakte',
    backgroundImage: '/backgrounds/keller-scene.png',
    backgroundPlaceholder:
      'linear-gradient(180deg, #2c2416 0%, #4a3f2a 40%, #3d3528 100%)',
    characters: [
      {
        id: 'host',
        name: 'Host',
        avatarUrl: null,
        position: { x: '35%', y: '65%' },
        align: 'left',
      },
    ],
    speechBubbles: [
      {
        characterId: 'host',
        speakerName: 'Host',
        text: 'Willkommen im Keller.\n\nHier beginnt jede gute Analyse: zwischen schwachem Licht, Staub und alten Protokollen.',
        anchor: 'left',
      },
    ],
    interaction: {
      options: [
        {
          id: 'cozy',
          label: 'Gemütlich.',
          nextStep: 10,
        },
        {
          id: 'magic',
          label: 'Hier unten passiert also die Magie?',
          nextStep: 10,
        },
      ],
    },
  },
  {
    id: 3,
    name: 'Erdgeschoss – Zweite Fallakte',
    backgroundImage: '/backgrounds/grossraum_monitor.png',
    backgroundPlaceholder:
      'linear-gradient(170deg, #e8e4dc 0%, #d4cfc4 50%, #c4bfb4 100%)',
    characters: [
      {
        id: 'host',
        name: 'Host',
        avatarUrl: null,
        position: { x: '50%', y: '63%' },
        align: 'left',
      },
    ],
    speechBubbles: [
      {
        characterId: 'host',
        speakerName: 'Host',
        text: 'Willkommen in deinem neuen Büro!\n\nHier ist es heller.\nUnd meistens etwas voller.',
        anchor: 'left',
      },
    ],
    interaction: {
      options: [
        {
          id: 'lively',
          label: 'Klingt aufregend.',
          nextStep: 10,
        },
        {
          id: 'stressful',
          label: 'Klingt anstrengend.',
          nextStep: 10,
        },
      ],
    },
  },
  {
    id: 4,
    name: 'Zweiter Stock – Dritte Fallakte',
    backgroundImage: '/backgrounds/Einzelbuero_tablet_new.jpg',
    backgroundPlaceholder:
      'linear-gradient(165deg, #f5f3ef 0%, #e8e6e0 40%, #dcd8d0 100%)',
    characters: [
      {
        id: 'host',
        name: 'Host',
        avatarUrl: null,
        position: { x: '65%', y: '64%' },
        align: 'right',
      },
    ],
    speechBubbles: [
      {
        characterId: 'host',
        speakerName: 'Host',
        text: 'Willkommen in deinem eigenen Büro!\n\nNur ein Schreibtisch.\n\nUnd ganz wichtig: nur eine Person pro Raum.',
        anchor: 'left',
      },
      {
        characterId: 'host',
        speakerName: 'Host',
        text: 'Passend, denn in dieser Fallakte geht es genau darum:\n\nWenn aus mehreren Gedanken plötzlich eine einzige Textwand wird: ein riesiger Block ohne Punkt und Komma.',
        anchor: 'left',
      },
    ],
    interaction: {
      options: [
        {
          id: 'less_discussion',
          label: 'Uff, das klingt anstrengend.',
          nextStep: 10,
        },
        {
          id: 'single_office_attacks',
          label: 'Einzelbüro für Einzel-Absätze?',
          nextStep: 10,
        },
      ],
    },
  },
  {
    id: 5,
    name: 'Corner Office – Abschluss',
    backgroundImage: '/backgrounds/Kuppelsaal_new.jpg',
    backgroundPlaceholder:
      'linear-gradient(150deg, #1a2a4a 0%, #2d4a6e 35%, #4a6fa5 70%, #87CEEB 100%)',
    characters: [
      {
        id: 'clara',
        name: 'Klara Blick',
        avatarUrl: null,
        position: { x: '25%', y: '62%' },
        align: 'left',
      },
      {
        id: 'uwe',
        name: 'Uwe-R. Sicht',
        avatarUrl: null,
        position: { x: '75%', y: '62%' },
        align: 'right',
      },
    ],
    speechBubbles: [
      {
        characterId: 'clara',
        speakerName: 'Klara Blick',
        text: 'Willkommen ganz oben!\n\nVon hier aus sieht Regelreich erstaunlich friedlich aus.',
        anchor: 'left',
      },
      {
        characterId: 'uwe',
        speakerName: 'Uwe-R. Sicht',
        text: 'Kein Fachchinesisch in den Kommentaren. Keine fehlenden Infos. Keine Textwände.',
        anchor: 'right',
      },
    ],
    interaction: {
      options: [
        {
          id: 'looks_harmless',
          label: 'Sieht harmlos aus.',
          nextStep: 1,
        },
      ],
    },
  },
]

export function getSceneById(id) {
  return SCENES.find((s) => s.id === Number(id)) ?? SCENES[0]
}
