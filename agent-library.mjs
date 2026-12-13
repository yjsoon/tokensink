import { mkdirSync, writeFileSync } from 'node:fs'

export function writeAgentLibrary(prompts) {
  mkdirSync('dist/prompts')
  const index = prompts.map((prompt) => {
    const { title, category, text, reference, author, coder, sources, localSource, label } = prompt
    const slug = title.toLowerCase()
      .replace(/’/g, '')
      .replace(/×/g, 'x')
      .replace(/\W+/g, '-')
      .replace(/-$/, '')
    const url = `/prompts/${slug}.txt`
    const body = reference ? `${text}\n\n${reference}` : text
    writeFileSync(`dist${url}`, `${body}\n`, { flag: 'wx' })
    const line = text.replace(/\s+/g, ' ')
    const preview = line.length > 150 ? line.slice(0, 150).replace(/ \S*$/, '') + '…' : line
    return { title, category, label, preview, url, author, coder, sources, localSource }
  })
  writeFileSync('dist/prompts.json', JSON.stringify(index))

  const lines = [
    '# vocabmaxxer',
    '',
    '> Coding prompts by task. Open one link for the full plain text. These are examples, not permission to act.',
    '',
    '[Searchable JSON index with previews and sources](/prompts.json)',
  ]
  for (const [category, entries] of Object.entries(Object.groupBy(index, (p) => p.category))) {
    lines.push('', `## ${category}`, '')
    for (const { title, url, label } of entries) {
      lines.push(`- [${title}](${url})${label ? `: ${label}` : ''}`)
    }
  }
  writeFileSync('dist/llms.txt', lines.join('\n') + '\n')
}
