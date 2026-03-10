export type Project = {
  name: string
  description: string
  tag: 'PRODUCT' | 'OSS' | 'STARTUP'
  url: string
}

export const projects: Project[] = [
  {
    name: 'Kejue',
    description: 'AI-powered call center platform — modern software replacing legacy telephony infrastructure',
    tag: 'STARTUP',
    url: 'https://kejue.co',
  },
  {
    name: 'Chorus AI',
    description: 'Voice AI for real-time conversations — natural, low-latency voice agents at scale',
    tag: 'PRODUCT',
    url: 'https://chorus-ai.co',
  },
  {
    name: 'Relay',
    description: 'Open source AI coding agent you can run locally — powered by Claude and OpenRouter',
    tag: 'OSS',
    url: 'https://relay.bannona.site',
  },
]
