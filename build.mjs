import { cpSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { parse } from 'yaml'
import models from './models.json' with { type: 'json' }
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
// Each card's era is the newest GPT, Opus and Gemini released on or before the post date.
// models.json also lists Sonnet releases, which the era leaves out.
const era = (date) =>
  ['GPT', 'Opus', 'Gemini'].flatMap(
    (family) => models.filter((m) => m.family === family && m.releasedAt <= date).at(-1)?.model ?? [],
  )
// Notes without any date were saved by the time they were seeded into this repository.
const seeded = '2026-12-13'
function add(
  prefix,
  category,
  titles,
  { author, coder = [], extract, reference, sources: declared, published, label } = {},
) {
  const [note, ...others] = notes.filter((n) => n.startsWith(prefix))
  if (!note || others.length) throw Error(`Prefix ${prefix} must match one note`)
  const raw = readFileSync(`seed/prompts/${note}`, 'utf8').split('## Note (Coder)')[0]
  const front = raw.match(/^---\n([\s\S]+?)\n---\n/)
  const meta = front ? parse(front[1]) : {}
  const sources =
    declared ??
    [meta.sources ?? meta.source ?? raw.match(/^Source: (https:\/\/\S+)/m)?.[1] ?? 'Seed note'].flat()
  // An X status ID encodes its post time: (id >> 22) + Twitter's epoch, in milliseconds.
  const status = sources[0].match(/^https:\/\/x\.com\/\w+\/status\/(\d+)/)?.[1]
  const publishedAt = status
    ? new Date(Number((BigInt(status) >> 22n) + 1288834974657n)).toLocaleDateString('en-CA', {
        timeZone: 'Asia/Singapore',
      })
    : (published ?? String(meta.date ?? meta.saved ?? seeded))
  const approximate = !status && !published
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
      publishedAt,
      approximate,
      era: era(publishedAt),
      label,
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
    // The screenshotted note says "dated September 10, 2026".
    published: '2026-09-10',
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
add('Adversarial unit', 'Testing', ['Adversarial unit test sweep'])
add('Agent-text', 'Lint & guardrails', ['Agent-text audit and ablation eval'], { author: 'Lauren (@poteto)' })
add('Anti-slop', 'Design & copy', ['Anti-slop design rules', 'Anti-slop rules, edited'], { coder: [1] })
add('Bombadil', 'Testing', ['Bombadil browser fuzzing'], { coder: [0] })
add('Break-it', 'Parallel agents', ['Five parallel breakers'])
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
// First commit of the SKILL.md.
add('Minimal', 'Testing', ['Minimal risk-based tests'], { published: '2026-11-06' })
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
add('Security audit', 'Review', ['Run a six-phase security audit'])
add('Two-stage', 'Simplification', ['Two-stage cleanup and refactor'])
add('Unreasonable', 'Workflow', ['Raise the bar', 'Ask clarifying questions'])
add('Use a second', 'Review', ['Use a second model as reviewer'])
add('Website', 'Design & copy', ['Website design rules'], { author: 'Vox (@voxyz_ai)' })
// arXiv v1 submission date.
add('Why AI', 'Design & copy', ['Write for a human reader'], { coder: [0], published: '2026-10-21' })

add('Accountable', 'Workflow', ['Accountable engineering owner'])
add('Adversarial bug', 'Review', ['Adversarial bug review in three steps'])
add('Deep test', 'Simplification', ['Deep test audit for dead code'])
// The blog post's datePublished.
add('Dynamic workflow', 'Parallel agents', ['Dynamic workflow examples'], { published: '2026-06-02' })
add('Make the plan', 'Workflow', ['Make the plan agent-ergonomic'])
add('Make this app', 'Performance', ['Benchmark each speedup'])
add('Master prompt', 'Simplification', ['Fix any vibecoded project'])
add('Mine review', 'Lint & guardrails', ['Mine review comments into rules'])
add('Narrow', 'Workflow', ['Narrow the causes, then log'])
add('No bolted', 'Lint & guardrails', ['No bolted-on features'])
add('Pesky', 'Parallel agents', ['Pesky bug workflow'])
add('QA hunt', 'Testing', ['QA hunt for 20 bugs'])
add('Ralph', 'Workflow', ['Ralph loop to shepherd a PR'])
// The gist's creation date.
add('Read-only', 'Simplification', ['Read-only simplification audit'], { published: '2026-08-14' })
add('Refactor pass', 'Simplification', ['Refactor pass skill'])
add('Repo audit', 'Review', ['Repo audit and improvement plan'])
add('Restyle', 'Design & copy', ['Describe a design you like', 'Restyle the app'])
add('Small targeted', 'Simplification', ['Small targeted refactor'])
add('Task brief', 'Workflow', ['Task brief for an engineer'])
add('Three sub-agents', 'Parallel agents', ['Three bug-hunting sub-agents'])
add('Turn an article', 'Workflow', ['Turn an article into practices'])
add('Two-way', 'Lint & guardrails', ['Two-way doors swing freely'])
// The whole note is the SKILL.md; its source and first commit date come from the repository.
add('XQC', 'Parallel agents', ['XQC-SWARM skill'], {
  author: 'malonehedges (@malonehedges)',
  sources: ['https://github.com/malonehedges/XQC-SWARM/blob/main/SKILL.md'],
  published: '2026-12-12',
  label: 'Tongue in cheek',
  extract: (raw) => [raw.trimEnd()],
})
add('pstack', 'Lint & guardrails', ['pstack NSWF prompt'])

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
  'arrow-down-wide-narrow',
  'eye-off',
]) {
  icons[key] = readFileSync(`node_modules/lucide-static/icons/${key}.svg`, 'utf8')
}
writeFileSync('dist/library.json', JSON.stringify({ prompts, terms, categories, icons }))
