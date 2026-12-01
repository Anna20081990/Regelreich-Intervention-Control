/**
 * Teil 1: Ersatzdialoge gemäß Skript vom 23.11.2026.
 * nextStep verweist auf einen Schritt, nextPart auf den nächsten Teil.
 */
export const PART1_CONVERSATION = [
  {
    stepIndex: 0,
    speechBubbles: [
      {
        characterId: 'uwe',
        speakerName: 'Uwe-R. Sicht',
        anchor: 'right',
        text: 'Willkommen im Media Lab!\nIch bin Uwe-R. Sicht. Ich beobachte hier, was zwischen den Zeilen passiert.',
      },
      {
        characterId: 'clara',
        speakerName: 'Klara Blick',
        anchor: 'left',
        text: 'Und ich bin Klara Blick. Ich prüfe, was davon am Ende wirklich stimmt.',
      },
      {
        characterId: 'clara',
        speakerName: 'Klara Blick',
        anchor: 'left',
        text: 'Wir haben schon auf Verstärkung gehofft! \nTikTalk produziert schneller Debatten, als wir Kaffee kochen können.',
      },
    ],
    options: [
      {
        id: 'what_media_lab',
        label: 'Was macht dieses Media Lab?',
        nextStep: 2,
      },
    ],
  },
  {
    stepIndex: 2,
    speechBubbles: [
      {
        characterId: 'uwe',
        speakerName: 'Uwe-R. Sicht',
        anchor: 'right',
        text: 'Wir beobachten TikTalk nicht wegen der Themen.',
      },
      {
        characterId: 'clara',
        speakerName: 'Klara Blick',
        anchor: 'left',
        text: 'Uns interessiert weniger das WAS, sondern das WIE.',
      },
      {
        characterId: 'uwe',
        speakerName: 'Uwe-R. Sicht',
        anchor: 'right',
        text: 'In den letzten Monaten sind uns drei Profile besonders aufgefallen: Emma Thon. Konrad Sens. Didi Famier.',
      },
      {
        characterId: 'clara',
        speakerName: 'Klara Blick',
        anchor: 'left',
        text: 'Intern nennen wir sie: das Trio Infernale. Die berüchtigten Drei.',
      },
    ],
    options: [
      {
        id: 'not_fanclub',
        label: 'Ich ahne, das ist kein Fanclub.',
        nextStep: 3,
      },
    ],
  },
  {
    stepIndex: 3,
    speechBubbles: [
      {
        characterId: 'uwe',
        speakerName: 'Uwe-R. Sicht',
        anchor: 'right',
        text: 'Sie arbeiten verdeckt. Und sie haben ein ziemlich fieses Talent.',
      },
    ],
    options: [
      {
        id: 'welches_talent',
        label: 'Welches Talent?',
        nextStep: 9,
      },
    ],
  },
  {
    stepIndex: 4,
    speechBubbles: [
      {
        characterId: 'uwe',
        speakerName: 'Uwe-R. Sicht',
        anchor: 'right',
        text: 'Richtig, Sherlock!',
        showOnOptionId: 'solve_cases',
      },
      {
        characterId: 'clara',
        speakerName: 'Klara Blick',
        anchor: 'left',
        text: 'Du sollst ihre Tricks genauer unter die Lupe nehmen.',
        showOnOptionId: 'solve_cases',
      },
      {
        characterId: 'uwe',
        speakerName: 'Uwe-R. Sicht',
        anchor: 'right',
        text: 'Ja, du sollst ihre Tricks genauer unter die Lupe nehmen.',
        showOnOptionId: 'detective_work',
      },
      {
        characterId: 'clara',
        speakerName: 'Klara Blick',
        anchor: 'left',
        text: 'Mit weniger Verfolgungsjagden. Aber mit genauso viel Blick fürs Detail.',
        showOnOptionId: 'detective_work',
      },
    ],
    options: [
      {
        id: 'what_do_i_get',
        label: 'Und was bekomme ich dafür?',
        nextStep: 5,
      },
    ],
  },
  {
    stepIndex: 5,
    speechBubbles: [
      {
        characterId: 'uwe',
        speakerName: 'Uwe-R. Sicht',
        anchor: 'right',
        text: 'Du startest im Keller.',
      },
      {
        characterId: 'clara',
        speakerName: 'Klara Blick',
        anchor: 'left',
        text: 'Mit jeder abgeschlossenen Fallakte steigst du ein Stockwerk höher.',
      },
      {
        characterId: 'uwe',
        speakerName: 'Uwe-R. Sicht',
        anchor: 'right',
        text: 'Vom Praktikum zum Profi.',
      },
    ],
    options: [
      {
        id: 'real_progress',
        label: 'Also ein echter Aufstieg?',
        nextStep: 6,
      },
      {
        id: 'to_corner_office',
        label: 'Vom Keller in die Chefetage?',
        nextStep: 6,
      },
    ],
  },
  {
    stepIndex: 6,
    speechBubbles: [
      {
        characterId: 'uwe',
        speakerName: 'Uwe-R. Sicht',
        anchor: 'right',
        text: 'So ist der Plan.',
      },
      {
        characterId: 'clara',
        speakerName: 'Klara Blick',
        anchor: 'left',
        text: 'Bei uns gilt: Je mehr du draufhast, desto höher sitzt du.',
      },
    ],
    options: [
      {
        id: 'who_guides_me',
        label: 'Und wer begleitet mich?',
        nextStep: 7,
      },
    ],
  },
  {
    stepIndex: 7,
    speechBubbles: [
      {
        characterId: 'uwe',
        speakerName: 'Uwe-R. Sicht',
        anchor: 'right',
        text: 'Du entscheidest.',
      },
      {
        characterId: 'clara',
        speakerName: 'Klara Blick',
        anchor: 'left',
        text: 'Wir arbeiten beide im Media Lab. Unterschiedlicher Stil. Gleicher Anspruch.',
      },
    ],
    options: [
      {
        id: 'clara',
        label: 'Klara Blick',
        nextStep: 8,
      },
      {
        id: 'uwe',
        label: 'Uwe-R. Sicht',
        nextStep: 8,
      },
    ],
  },
  {
    stepIndex: 8,
    speechBubbles: [
      {
        characterId: 'host',
        speakerName: 'Host',
        anchor: 'left',
        text: 'Super! Dann kann es jetzt ja los gehen.',
      },
    ],
    options: [
      {
        id: 'finally',
        label: 'Na endlich!',
        nextPart: 2,
      },
      {
        id: 'what_awaits_me',
        label: 'Wo bleibt der Kaffee?!',
        nextPart: 2,
      },
    ],
  },
  {
    stepIndex: 9,
    speechBubbles: [
      {
        characterId: 'uwe',
        speakerName: 'Uwe-R. Sicht',
        anchor: 'right',
        text: 'Diskussionen in die falsche Richtung zu lenken: Wie ein Navi, das absichtlich falsch abbiegt.',
      },
      {
        characterId: 'clara',
        speakerName: 'Klara Blick',
        anchor: 'left',
        text: 'Und genau deshalb gibt es zu jedem von ihnen eine eigene Fallakte.',
      },
    ],
    options: [
      {
        id: 'solve_cases',
        label: 'Und ich soll die lösen?',
        nextStep: 4,
      },
      {
        id: 'detective_work',
        label: 'Das klingt fast wie Detektivarbeit.',
        nextStep: 4,
      },
    ],
  },
]

export function getPart1Step(stepIndex) {
  return (
    PART1_CONVERSATION.find((step) => step.stepIndex === stepIndex) ??
    PART1_CONVERSATION[0]
  )
}
