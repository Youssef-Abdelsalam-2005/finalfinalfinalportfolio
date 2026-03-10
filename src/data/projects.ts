export type Project = {
  name: string
  description: string
  tag: 'PRODUCT' | 'OSS'
  url: string
}

export const projects: Project[] = [
  {
    name: 'project-one',
    description: 'Short description of what this is and who it is for',
    tag: 'PRODUCT',
    url: 'https://example.com',
  },
  {
    name: 'oss-library',
    description: 'What problem it solves in one sentence',
    tag: 'OSS',
    url: 'https://github.com/you/oss-library',
  },
  {
    name: 'another-thing',
    description: 'A sentence about this project',
    tag: 'PRODUCT',
    url: 'https://example.com/another',
  },
]
