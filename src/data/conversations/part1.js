/** Fallback für Teil 1 nach dem Kontrollgruppen-Skript vom 23.11.2026. */
export const PART1_CONVERSATION = [
  {
    stepIndex: 0,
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
  {
    stepIndex: 1,
    speechBubbles: [
      {
        characterId: 'uwe',
        speakerName: 'Uwe-R. Sicht',
        text: 'Arbeit ja. Aber keine Sorge: Wir haben ein System.',
        showOnOptionId: 'workload',
        anchor: 'right',
      },
      {
        characterId: 'clara',
        speakerName: 'Klara Blick',
        text: 'Und mit System lässt sich selbst das größte Kommentar-Chaos sortieren.',
        showOnOptionId: 'workload',
        anchor: 'left',
      },
      {
        characterId: 'uwe',
        speakerName: 'Uwe-R. Sicht',
        text: 'Der Kaffee? Glatte 10 von 10.',
        showOnOptionId: 'coffee',
        anchor: 'right',
      },
      {
        characterId: 'clara',
        speakerName: 'Klara Blick',
        text: 'Die Diskussionen auf TikTalk dagegen? Gerade eher 5 von 10. Deshalb sind wir hier.',
        showOnOptionId: 'coffee',
        anchor: 'left',
      },
    ],
    options: [
      {
        id: 'what_media_lab',
        label: 'Was genau macht das Media Lab?',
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
        text: 'Wir beobachten TikTalk nicht wegen der Themen.',
        anchor: 'right',
      },
      {
        characterId: 'clara',
        speakerName: 'Klara Blick',
        text: 'Uns interessiert weniger das WAS, sondern das WIE.',
        anchor: 'left',
      },
      {
        characterId: 'uwe',
        speakerName: 'Uwe-R. Sicht',
        text: 'In den letzten Monaten sind uns drei Profile besonders aufgefallen: Conni Plex. Konsti Tekst. Lee Ott.',
        anchor: 'right',
      },
      {
        characterId: 'clara',
        speakerName: 'Klara Blick',
        text: 'Intern nennen wir sie nur: das Chaos-Trio.',
        anchor: 'left',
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
        text: 'Fanclub eher nicht.\n\nAber sie haben eines gemeinsam: Sie wissen genau, wie man Diskussionen unnötig kompliziert macht.',
        anchor: 'right',
      },
      {
        characterId: 'clara',
        speakerName: 'Klara Blick',
        text: 'Und genau deshalb gibt es zu jedem von ihnen eine eigene Fallakte.',
        anchor: 'left',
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
  {
    stepIndex: 4,
    speechBubbles: [
      {
        characterId: 'uwe',
        speakerName: 'Uwe-R. Sicht',
        text: 'Ganz so dramatisch ist es nicht.',
        showOnOptionId: 'solve_cases',
        anchor: 'right',
      },
      {
        characterId: 'clara',
        speakerName: 'Klara Blick',
        text: 'Aber ja. Du wirst ihre Tricks genauer unter die Lupe nehmen.',
        showOnOptionId: 'solve_cases',
        anchor: 'left',
      },
      {
        characterId: 'uwe',
        speakerName: 'Uwe-R. Sicht',
        text: 'Ja, du wirst ihre Tricks genauer unter die Lupe nehmen.',
        showOnOptionId: 'detective_work',
        anchor: 'right',
      },
      {
        characterId: 'clara',
        speakerName: 'Klara Blick',
        text: 'Mit weniger Verfolgungsjagden. Aber mit genauso viel Blick fürs Detail.',
        showOnOptionId: 'detective_work',
        anchor: 'left',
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
        text: 'Du startest im Keller.',
        anchor: 'right',
      },
      {
        characterId: 'clara',
        speakerName: 'Klara Blick',
        text: 'Mit jeder abgeschlossenen Fallakte steigst du ein Stockwerk höher.',
        anchor: 'left',
      },
      {
        characterId: 'uwe',
        speakerName: 'Uwe-R. Sicht',
        text: 'Vom Praktikum zum Profi.',
        anchor: 'right',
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
        text: 'So ist der Plan.',
        anchor: 'right',
      },
      {
        characterId: 'clara',
        speakerName: 'Klara Blick',
        text: 'Bei uns gilt: Je mehr du draufhast, desto höher sitzt du.',
        anchor: 'left',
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
        text: 'Du entscheidest.',
        anchor: 'right',
      },
      {
        characterId: 'clara',
        speakerName: 'Klara Blick',
        text: 'Wir arbeiten beide im Media Lab. Unterschiedlicher Stil. Gleicher Anspruch.',
        anchor: 'left',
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
        text: 'Super! Dann kann es jetzt ja los gehen.',
        anchor: 'left',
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
        label: 'Was mich wohl erwartet…',
        nextPart: 2,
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
