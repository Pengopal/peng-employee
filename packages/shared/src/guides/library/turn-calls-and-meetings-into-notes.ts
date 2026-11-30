import type { Guide } from '../schema.ts';

export default {
  slug: 'turn-calls-and-meetings-into-notes',
  title: 'Get written notes and a to-do list from every meeting and call',
  summary:
    "Stop writing notes while you talk. A note-taking app records the conversation (with everyone's agreement), writes a summary, and lists who agreed to do what.",
  area: 'paperwork',
  sectors: ['all'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free-plan',
  effort: 'under-an-hour',
  skill: 'none',
  youNeed: [
    'A smartphone or computer',
    'The agreement of everyone in the conversation to be recorded',
  ],
  tools: [
    {
      name: 'Otter',
      url: 'https://otter.ai/',
      kind: 'app',
      note: 'Free plan with a monthly limit and a short limit per conversation. Records in-person meetings on the phone app.',
    },
    {
      name: 'Google Meet "Take notes for me"',
      url: 'https://support.google.com/meet/answer/14754931',
      kind: 'built-in',
      note: 'For video calls on Google Meet. Needs a Google Workspace or Google AI plan that includes it.',
    },
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan. Turns a pasted transcript into tidy notes and an email.',
    },
  ],
  steps: [
    {
      title: 'Always ask first',
      body: 'Before you record, say "Is it all right if I record this so I get the notes right?" Recording without consent is against the law in some places, and it breaks trust everywhere. If anyone says no, take notes by hand.',
    },
    {
      title: 'In-person meetings: record with Otter',
      body: 'Install the Otter app and sign up. When the meeting starts, tap the record button and put the phone on the table between you. Tap stop at the end. Otter writes the transcript and a short summary.',
      tip: 'The free plan stops recording after a set time per conversation. For long meetings, start a new recording when it stops.',
    },
    {
      title: 'Video calls on Google Meet: use the built-in notes',
      body: 'If your Google plan includes it, join the meeting at meet.google.com on a computer, select Take notes for me at the top right of the screen, and start it. Everyone sees that notes are being taken. The notes arrive as a Google Doc, and the organiser gets an email with a link shortly after the meeting. It works for meetings held in English and a few other languages, one language at a time.',
    },
    {
      title: 'Phone calls: summarise straight after',
      body: "If you cannot record a phone call, open your phone's voice recorder or Otter right after the call and talk through what was agreed for one minute. That recording becomes your notes.",
    },
    {
      title: 'Turn the transcript into actions',
      body: 'Copy the transcript or summary into ChatGPT with the prompt below.',
      example:
        'Here is the transcript of a meeting about [topic] for [your business name]. Give me: (1) a summary in five bullet points, (2) a list of every action agreed, with who will do it and by when, if it was said, (3) anything left undecided. Do not add anything that was not said. Then draft a short, friendly follow-up email to [who] confirming the actions.',
    },
    {
      title: 'Send the follow-up and file the notes',
      body: "Check the summary and the email against what you remember, fix anything wrong, and send it. Save the notes in one folder (or in the customer's file) so you can find them later.",
    },
  ],
  checks: [
    'Get consent before recording. In some provinces, states and in the UK, recording someone without telling them can be illegal or break data protection rules.',
    'Transcripts mishear names, numbers and accents. Reviewers of every note-taker say so. Check names, dates and amounts before you rely on them.',
    'Do not record conversations about health, legal matters or staff discipline in a third-party app without professional advice.',
  ],
  sources: [
    {
      title: 'Google Meet Help: "Take notes for me" in Google Meet',
      url: 'https://support.google.com/meet/answer/14754931',
      kind: 'vendor',
    },
    {
      title: 'Otter: AI notetaker and transcription',
      url: 'https://otter.ai/',
      kind: 'vendor',
    },
    {
      title: 'Otter user reviews on Google Play',
      url: 'https://play.google.com/store/apps/details?id=com.aisense.otter',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 22,
} satisfies Guide;
