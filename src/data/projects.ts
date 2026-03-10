export type Project = {
  name: string
  description: string
  tag: 'PRODUCT' | 'OSS' | 'STARTUP'
  url: string
}

export const projects: Project[] = [
  {
    name: 'Kejue',
    description: 'AI-powered call center platform',
    tag: 'STARTUP',
    url: 'https://kejue.co',
  },
  {
    name: 'Chorus',
    description: 'Voice AI for real-time conversations',
    tag: 'PRODUCT',
    url: 'https://chorus-ai.co',
  },
  {
    name: 'Relay',
    description: 'Open source AI coding agent you can run locally',
    tag: 'OSS',
    url: 'https://relay.bannona.site',
  },
]
