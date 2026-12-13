import { cpSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { parse } from 'yaml'
import terms from './terms.json' with { type: 'json' }

const categories = {
  'All prompts': 'layout-grid',
  Review: 'scan-search',
  Simplification: 'eraser',
  Testing: 'flask-conical',
  'Design & copy': 'palette',
  Performance: 'gauge',
  'Parallel agents': 'network',
  'Game dev': 'gamepad-2',
  Workflow: 'workflow',
  'Lint & guardrails': 'shield-check',
}
const prompts = []
const notes = readdirSync('seed/prompts')
function add(prefix, category, titles, { author, coder = [], extract, reference } = {}) {
  const note = notes.find((n) => n.startsWith(prefix))
  const raw = readFileSync(`seed/prompts/${note}`, 'utf8').split('## Note (Coder)')[0]
  const front = raw.match(/^---\n([\s\S]+?)\n---\n/)
  const meta = front ? parse(front[1]) : {}
  const sources = [
    meta.sources ?? meta.source ?? raw.match(/^Source: (https:\/\/\S+)/m)?.[1] ?? 'Seed note',
  ].flat()
  // Pair all fences before filtering so a shell block's closing fence can't open a prompt.
  const blocks = extract
    ? extract(raw)
    : [...raw.matchAll(/^```([^\n]*)\n([\s\S]*?)^```$/gm)]
        .filter(([, language]) => !language.trim())
        .map(([, , text]) => text.replace(/\n$/, ''))
  if (blocks.length !== titles.length) throw Error(`Check prompt count in ${note}`)
  blocks.forEach((text, i) => {
    const group = Array.isArray(category) ? category[i] : category
    if (!categories[group]) throw Error(group)
    prompts.push({
      note,
      category: group,
      title: titles[i],
      text,
      author: author ?? meta.author ?? 'Unknown author',
      sources,
      coder: coder.includes(i),
      tags: meta.tags,
      date: meta.date ?? meta.saved,
      reference: reference?.(raw),
    })
  })
}

add('Implicit', 'Review', ['Find implicit state machines'])
add('Delete-first', 'Simplification', ['Delete-first codebase audit'], {
  author: 'Anthony Riera (@anthonyriera), edited by YJ',
})
add(
  'Delusional',
  ['Performance', 'Simplification', 'Testing', 'Testing'],
  [
    'Make it 100× faster',
    'Cut the codebase in half',
    'Turn bugs into property tests',
    'Prove implicit invariants',
  ],
)
add('Launch', 'Parallel agents', ['Five first-time users'], { author: '@roundtablespace', coder: [0] })
add(
  'Game dev',
  'Game dev',
  [
    'Build five versions',
    'Stress-test the map',
    'Find dominant strategies',
    'Prove loot invariants',
    'Make bugs reproducible',
    'Profile at 120 fps',
    'Verify the game',
    'Game-feel vocabulary',
  ],
  {
    extract: (raw) => {
      const [intro, words] = raw.split('some words to yell at the swarm:')
      return [...intro.matchAll(/^• (.+)$/gm)].map((m) => m[1]).concat(words.trim())
    },
  },
)
add(
  'Goated',
  ['Simplification', 'Workflow', 'Review', 'Workflow'],
  ['Simplify a diff', 'Incremental commits', 'API and documentation pass', 'Agent handoff'],
  {
    extract: (raw) => [...raw.matchAll(/^> (.+)$/gm)].map((m) => m[1]),
  },
)
add(
  '4 things',
  ['Workflow', 'Simplification', 'Performance', 'Review'],
  [
    'Unstick old threads',
    'Refactor bug-prone areas',
    'Telemetry-driven jitter fixes',
    'Review the week’s main project',
  ],
)
add('59 lint', 'Lint & guardrails', ['59 lint rules for coding agents'], {
  coder: [0],
  reference: (raw) => raw.split('## Post')[1].split('## Prompt')[0].trim(),
})
add('Adversarial', 'Testing', ['Adversarial unit test sweep'])
add('Agent-text', 'Lint & guardrails', ['Agent-text audit and ablation eval'], { author: 'Lauren (@poteto)' })
add('Anti-slop', 'Design & copy', ['Anti-slop design rules', 'Anti-slop rules, edited'], { coder: [1] })
add('Bombadil', 'Testing', ['Bombadil browser fuzzing'], { coder: [0] })
add('Deeper', 'Workflow', ['Deeper, not bigger'])
add('Design rules', 'Design & copy', ['Combined design rules'], {
  author: 'Vox (@voxyz_ai) and Andrew (@amlinarev)',
  coder: [0],
})
add('Exhaustive', 'Performance', ['Speed up page loads with production traces'])
add('Fix folksy', 'Design & copy', ['Fix folksy UI copy'])
add('Frontend', 'Simplification', ['Frontend simplification audit'])
add('Guardrail', 'Lint & guardrails', ['Audit agent guardrails'])
add('Lock golden', 'Testing', ['Lock golden user paths'], {
  extract: (raw) => [raw.split('## Prompt')[1].trim()],
})
add('Make CI', 'Performance', ['Make CI 20× faster · summary'], {
  extract: (raw) => [raw.split('## Summary')[1].trim()],
})
add('Minimal', 'Testing', ['Minimal risk-based tests'])
add('No tautological', 'Lint & guardrails', ['Add the rule to AGENTS.md', 'No tautological tests'])
add('One-line', 'Workflow', ['Abstract thinking', 'First principles', 'Architect’s perspective'])
add(
  'Performance',
  'Performance',
  [
    'Parallelize hot paths',
    'Fetch fewer fields',
    'Avoid repeated URL parsing',
    'Reuse regular expressions',
    'Promote hot JSONB keys',
  ],
  {
    extract: (raw) => [...raw.matchAll(/^\d\. (.+)$/gm)].map((m) => m[1]),
  },
)
add('Two-stage', 'Simplification', ['Two-stage cleanup and refactor'])
add('Unreasonable', 'Workflow', ['Raise the bar', 'Ask clarifying questions'])
add('Use a second', 'Review', ['Use a second model as reviewer'])
add('Website', 'Design & copy', ['Website design rules'], { author: 'Vox (@voxyz_ai)' })
add('Why AI', 'Design & copy', ['Write for a human reader'], { coder: [0] })

rmSync('dist', { recursive: true, force: true })
cpSync('public', 'dist', { recursive: true })
writeFileSync(
  'dist/glossary.html',
  readFileSync('public/index.html', 'utf8').replace('/point-left.webp', '/handraise.webp'),
)
for (const p of prompts) {
  if (p.sources[0].startsWith('https://')) continue
  const image = readFileSync(`seed/prompts/${p.note}`, 'utf8').match(
    /!\[\[attachments\/([\w-]+\.png)\]\]/,
  )?.[1]
  if (image) {
    cpSync(`seed/prompts/attachments/${image}`, `dist/${image}`)
    p.localSource = `/${image}`
  } else {
    p.localSource = `/${p.note.replace(/\.md$/, '').toLowerCase().replace(/\W+/g, '-')}.txt`
    writeFileSync(`dist${p.localSource}`, `${p.title}\n${p.author} · ${p.sources[0]}\n\n${p.text}\n`)
  }
}
const font = 'node_modules/@fontsource-variable/dm-sans'
cpSync(`${font}/files/dm-sans-latin-wght-normal.woff2`, 'dist/dm.woff2')
cpSync(`${font}/LICENSE`, 'dist/font-license.txt')
cpSync('node_modules/lucide-static/LICENSE', 'dist/icons-license.txt')
const icons = {}
for (const key of [
  ...Object.values(categories),
  'arrow-up-right',
  'copy',
  'check',
  'search',
  'book-open',
  'library',
]) {
  icons[key] = readFileSync(`node_modules/lucide-static/icons/${key}.svg`, 'utf8')
}
writeFileSync('dist/library.json', JSON.stringify({ prompts, terms, categories, icons }))
