/**
 * Szenen-Konfiguration für alle 5 Teile (inkl. Teil 5 – Kuppelsaal).
 * Default-Hintergrund: ein Bild für alle Teile; später pro Teil eigenes Bild möglich.
 */
const DEFAULT_BACKGROUND = '/backgrounds/default-scene.png'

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
    backgroundPlaceholder: 'linear-gradient(160deg, #87CEEB 0%, #B0E0E6 50%, #E0F4FF 100%)',
    characters: [
      { id: 'clara', name: 'Klara Blick', avatarUrl: null, position: { x: '18%', y: '62%' }, align: 'left' },
      { id: 'uwe', name: 'Uwe-R. Sicht', avatarUrl: null, position: { x: '72%', y: '62%' }, align: 'right' },
    ],
    speechBubbles: [
      { characterId: 'uwe', speakerName: 'Uwe-R. Sicht', text: 'Ah. Du musst fürs Sommerpraktikum hier sein.\nIch bin Uwe-R. Sicht. Ich beobachte, was zwischen den Zeilen passiert.', anchor: 'right' },
      { characterId: 'clara', speakerName: 'Klara Blick', text: 'Und ich bin Klara Blick. Ich prüfe, was davon am Ende wirklich stimmt.', anchor: 'left' },
      { characterId: 'clara', speakerName: 'Klara Blick', text: 'Wir haben schon auf Verstärkung gehofft! \nTikTalk produziert schneller Debatten, als wir Kaffee kochen können.', anchor: 'left' },
    ],
    interaction: {
      options: [
        { id: 'a', label: 'Ja, lass uns starten!' },
        { id: 'b', label: 'Moment, noch Fragen.' },
      ],
    },
  },
  {
    id: 2,
    name: 'Keller – Erste Fallakte',
    backgroundImage: '/backgrounds/keller-scene.png',
    backgroundPlaceholder: 'linear-gradient(180deg, #2c2416 0%, #4a3f2a 40%, #3d3528 100%)',
    characters: [
      { id: 'host', name: 'Host', avatarUrl: null, position: { x: '35%', y: '65%' }, align: 'left' },
    ],
    speechBubbles: [
      { characterId: 'host', speakerName: 'Host', text: 'Willkommen im Keller.\nHier beginnt jede gute Analyse: zwischen schwachem Licht, Staub und alten Protokollen.', anchor: 'left' },
    ],
    interaction: {
      options: [
        { id: 'ok', label: 'Verstanden. Klingt logisch.' },
        { id: 'frage', label: 'Moment, das klingt verdächtig nach Drama.' },
      ],
    },
  },
  {
    id: 3,
    name: 'Erdgeschoss – Zweite Fallakte',
    backgroundImage: '/backgrounds/open-office-scene.svg',
    backgroundPlaceholder: 'linear-gradient(170deg, #e8e4dc 0%, #d4cfc4 50%, #c4bfb4 100%)',
    characters: [
      { id: 'host', name: 'Host', avatarUrl: null, position: { x: '50%', y: '63%' }, align: 'left' },
    ],
    speechBubbles: [
      { characterId: 'host', speakerName: 'Host', text: 'Willkommen in deinem neuen Büro!\nHier ist es heller.\nUnd meistens etwas voller.', anchor: 'left' },
    ],
    interaction: {
      options: [
        { id: 'weiter', label: 'Weiter zum Auftrag!' },
        { id: 'kurz', label: 'Kurz zusammenfassen, bitte.' },
      ],
    },
  },
  {
    id: 4,
    name: 'Zweiter Stock – Dritte Fallakte',
    backgroundImage: '/backgrounds/private-office-scene.svg',
    backgroundPlaceholder: 'linear-gradient(165deg, #f5f3ef 0%, #e8e6e0 40%, #dcd8d0 100%)',
    characters: [
      { id: 'host', name: 'Host', avatarUrl: null, position: { x: '65%', y: '64%' }, align: 'right' },
    ],
    speechBubbles: [
      { characterId: 'host', speakerName: 'Host', text: 'Willkommen in deinem eigenen Büro!\nNur ein Schreibtisch.\nUnd ganz wichtig: nur eine Person pro Raum.', anchor: 'right' },
      { characterId: 'host', speakerName: 'Host', text: 'Passend, denn in dieser Fallakte geht es genau darum:\nWenn es plötzlich nicht mehr um ein Thema geht, sondern um eine einzelne Person.', anchor: 'right' },
    ],
    interaction: {
      options: [
        { id: 'los', label: 'Alles klar, ich bin bereit.' },
        { id: 'beispiel', label: 'Zeig mir ein Beispiel.' },
      ],
    },
  },
  {
    id: 5,
    name: 'Kuppelsaal – Abschluss',
    backgroundImage: '/backgrounds/Kuppelsaal_new.jpg',
    backgroundPlaceholder: 'linear-gradient(150deg, #1a2a4a 0%, #2d4a6e 35%, #4a6fa5 70%, #87CEEB 100%)',
    characters: [
      { id: 'clara', name: 'Klara Blick', avatarUrl: null, position: { x: '25%', y: '62%' }, align: 'left' },
      { id: 'uwe', name: 'Uwe-R. Sicht', avatarUrl: null, position: { x: '75%', y: '62%' }, align: 'right' },
    ],
    speechBubbles: [
      { characterId: 'clara', speakerName: 'Klara Blick', text: 'Willkommen ganz oben!\nVon hier aus sieht Regelreich erstaunlich friedlich aus.', anchor: 'left' },
      { characterId: 'uwe', speakerName: 'Uwe-R. Sicht', text: 'Kein Gefühlschaos in den Kommentaren. Keine künstlichen Mehrheiten. Keine persönlichen Angriffe.', anchor: 'right' },
    ],
    interaction: {
      options: [
        { id: 'ja', label: 'Ja, sehr gerne!' },
        { id: 'überlegen', label: 'Ich überlege es mir.' },
      ],
    },
  },
]

export function getSceneById(id) {
  return SCENES.find((s) => s.id === Number(id)) ?? SCENES[0]
}
