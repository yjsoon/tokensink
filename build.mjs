import { cpSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { parse } from 'yaml'
import { slug, writeAgentLibrary } from './agent-library.mjs'
import models from './models.json' with { type: 'json' }
import terms from './terms.json' with { type: 'json' }

const categories = {
  'All prompts': 'layout-grid',
  Review: 'scan-search',
  Simplification: 'eraser',
  Testing: 'flask-conical',
  Design: 'palette',
  Writing: 'pen-line',
  Performance: 'gauge',
  'Parallel agents': 'network',
  'Game dev': 'gamepad-2',
  Workflow: 'workflow',
  'Lint & guardrails': 'shield-check',
  'AGENTS.md': 'file-text',
  'Life admin': 'clipboard-list',
}
const prompts = []
const localFiles = new Map()
const notes = readdirSync('seed/prompts')
// Each card's era is the newest GPT, Opus and Gemini released on or before the post date.
// models.json also lists Sonnet releases, which the era leaves out.
const era = (date) =>
  ['GPT', 'Opus', 'Gemini'].flatMap(
    (family) => models.filter((m) => m.family === family && m.releasedAt <= date).at(-1)?.model ?? [],
  )
// Notes without any date were saved by the time they were seeded into this repository.
const seeded = '2026-12-13'

function readNote(note) {
  const raw = readFileSync(`seed/prompts/${note}`, 'utf8').replaceAll('\r\n', '\n')
  const front = raw.match(/^---\n([\s\S]*?)\n---\n/)
  const meta = front ? (parse(front[1]) ?? {}) : {}
  const lines = raw.slice(front?.[0].length ?? 0).split('\n')
  const prose = []
  const blocks = []
  const headings = []
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    if (line.startsWith('## ')) headings.push(i)
    if (line.trimEnd() === '## Note (Coder)') break
    if (!line.startsWith('```')) {
      prose.push(line)
      continue
    }
    const start = ++i
    while (i < lines.length && lines[i].trimEnd() !== '```') i++
    if (i === lines.length) throw Error(`Unclosed fence in ${note}`)
    if (line.trimEnd() === '```') blocks.push(lines.slice(start, i).join('\n'))
  }
  function section(title) {
    const index = headings.findIndex((i) => lines[i].trimEnd() === `## ${title}`)
    if (index === -1) throw Error(`Missing ${title} in ${note}`)
    return lines
      .slice(headings[index] + 1, headings[index + 1])
      .join('\n')
      .trim()
  }
  return { meta, prose: prose.join('\n'), raw, blocks, section }
}

function add(
  prefix,
  category,
  titles,
  { author, coder = [], extract, reference, sources: declared, published, label } = {},
) {
  const matches = notes.filter((n) => n.endsWith('.md') && n.startsWith(prefix))
  if (matches.length !== 1)
    throw Error(`Expected one note starting with ${prefix}, found ${matches.length}`)
  const [note] = matches
  const parsed = readNote(note)
  const { meta, prose, section } = parsed
  const sources =
    declared ??
    [meta.sources ?? meta.source ?? prose.match(/^Source: (https:\/\/\S+)/m)?.[1] ?? 'Seed note'].flat()
  if (!sources.length || sources.some((s) => typeof s !== 'string' || !s.trim())) {
    throw Error(`Invalid sources in ${note}`)
  }
  const local = sources.filter((s) => !s.startsWith('https://'))
  // An X status ID encodes its post time: (id >> 22) + Twitter's epoch, in milliseconds.
  const status = sources[0].match(/^https:\/\/x\.com\/\w+\/status\/(\d+)/)?.[1]
  const publishedAt = status
    ? new Date(Number((BigInt(status) >> 22n) + 1288834974657n)).toLocaleDateString('en-CA', {
        timeZone: 'Asia/Singapore',
      })
    : (published ?? String(meta.date ?? meta.saved ?? seeded))
  const approximate = !status && !published
  const blocks = extract ? extract(parsed) : parsed.blocks
  if (blocks.length !== titles.length) throw Error(`Check prompt count in ${note}`)
  const image = local.length && prose.match(/!\[\[attachments\/([\w-]+\.png)\]\]/)?.[1]
  if (image) localFiles.set(`/${image}`, readFileSync(`seed/prompts/attachments/${image}`))
  blocks.forEach((text, i) => {
    if (!text.trim()) throw Error(`Empty prompt in ${note}`)
    const group = Array.isArray(category) ? category[i] : category
    if (!categories[group]) throw Error(group)
    const p = {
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
      reference: reference && section(reference),
    }
    if (image) {
      p.localSource = `/${image}`
    } else if (local.length) {
      const slug = note.replace(/\.md$/, '').toLowerCase().replace(/\W+/g, '-')
      p.localSource = `/${slug}${blocks.length > 1 ? `-${i + 1}` : ''}.txt`
      localFiles.set(p.localSource, `${p.title}\n${p.author} · ${local.join(' · ')}\n\n${text}\n`)
    }
    prompts.push(p)
  })
}

add('Implicit', 'Review', ['Find implicit state machines'])
add('Delete-first', 'Simplification', ['Delete-first codebase audit'])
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
add('Launch', 'Parallel agents', ['Five first-time users'], {
  author: '@roundtablespace',
  coder: [0],
})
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
    extract: ({ prose }) => {
      const [intro, words] = prose.split('some words to yell at the swarm:')
      return [...intro.matchAll(/^• (.+)$/gm)].map((m) => m[1]).concat(words.trim())
    },
  },
)
add(
  'Goated',
  ['Simplification', 'Workflow', 'Review', 'Workflow'],
  ['Simplify a diff', 'Incremental commits', 'API and documentation pass', 'Agent handoff'],
  {
    extract: ({ prose }) => [...prose.matchAll(/^> (.+)$/gm)].map((m) => m[1]),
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
  reference: 'Post',
})
add('Adversarial unit', 'Testing', ['Adversarial unit test sweep'])
add('Agent-text', 'Lint & guardrails', ['Agent-text audit and ablation eval'], {
  author: 'Lauren (@poteto)',
})
add('Anti-slop', 'AGENTS.md', ['Anti-slop design rules', 'Anti-slop rules, edited'], {
  coder: [1],
})
add('Bombadil', 'Testing', ['Bombadil browser fuzzing'], { coder: [0] })
add('Break-it', 'Parallel agents', ['Five parallel breakers'])
// The blog post's date, from the X post that links it.
add('Deeper', 'Workflow', ['Deeper, not bigger'], { published: '2026-10-13' })
add('Design rules', 'AGENTS.md', ['Combined design rules'], {
  author: 'Vox (@voxyz_ai) and Andrew (@amlinarev)',
  coder: [0],
})
add('Exhaustive', 'Performance', ['Speed up page loads with production traces'])
add('Fix folksy', 'Writing', ['Fix folksy UI copy'])
add('Frontend', 'Simplification', ['Frontend simplification audit'])
add('Guardrail', 'Lint & guardrails', ['Audit agent guardrails'])
add('Lock golden', 'Testing', ['Lock golden user paths'], {
  extract: ({ section }) => [section('Prompt')],
})
add('Make CI 20x', 'Performance', ['Make CI 20× faster · summary'], {
  extract: ({ section }) => [section('Summary')],
})
// First commit of the SKILL.md.
add('Minimal', 'Testing', ['Minimal risk-based tests'], { published: '2026-11-06' })
add(
  'No tautological',
  ['Lint & guardrails', 'AGENTS.md'],
  ['Add the rule to AGENTS.md', 'No tautological tests'],
)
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
    extract: ({ prose }) => [...prose.matchAll(/^\d\. (.+)$/gm)].map((m) => m[1]),
  },
)
add('Security audit', 'Review', ['Run a six-phase security audit'])
add('Two-stage', 'Simplification', ['Two-stage cleanup and refactor'])
add('Unreasonable', 'Workflow', ['Raise the bar', 'Ask clarifying questions'])
add('Use a second', 'Review', ['Use a second model as reviewer'])
add('Website', 'AGENTS.md', ['Website design rules'], { author: 'Vox (@voxyz_ai)' })
// arXiv v1 submission date.
add('Why AI', 'Writing', ['Write for a human reader'], { coder: [0], published: '2026-10-21' })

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
add('No bolted', 'AGENTS.md', ['No bolted-on features'])
add('Parallel perf', 'Performance', ['Parallel perf swarm goal'])
add('Pesky', 'Parallel agents', ['Pesky bug workflow'])
add('QA hunt', 'Testing', ['QA hunt for 20 bugs'])
add('Ralph', 'Workflow', ['Ralph loop to shepherd a PR'])
// The gist's creation date.
add('Read-only', 'Simplification', ['Read-only simplification audit'], { published: '2026-08-14' })
add('Refactor pass', 'Simplification', ['Refactor pass skill'])
add('Repo audit', 'Review', ['Repo audit and improvement plan'])
add('Restyle', 'Design', ['Describe a design you like', 'Restyle the app'])
add('Small targeted', 'Simplification', ['Small targeted refactor'])
add('Task brief', 'Workflow', ['Task brief for an engineer'])
add('Three sub-agents', 'Parallel agents', ['Three bug-hunting sub-agents'])
add('Turn an article', 'Workflow', ['Turn an article into practices'])
add('Two-way', 'AGENTS.md', ['Two-way doors swing freely'])
// The whole note is the SKILL.md; its source and first commit date come from the repository.
add('XQC', 'Parallel agents', ['XQC-SWARM skill'], {
  author: 'malonehedges (@malonehedges)',
  sources: ['https://github.com/malonehedges/XQC-SWARM/blob/main/SKILL.md'],
  published: '2026-12-12',
  label: 'Tongue in cheek',
  extract: ({ raw }) => [raw.trimEnd()],
})
add('pstack', 'Lint & guardrails', ['pstack NSWF prompt'])
add('Approval-first', 'Simplification', ['Approval-first repo debloat'])
add('Timezone', 'Review', ['Timezone and date bug audit'])
add('Global AGENTS', 'AGENTS.md', ['Global AGENTS.md for design-first UX'])
add('Hidden 10x speedup', 'Performance', ['Hidden 10x speedup'])
add('Prove it', 'Testing', ['Prove it end to end'])
add('UI audit', 'Design', ['UI audit for computer-use agents'])
add('Agent-friendly', 'Design', ['Agent-friendly command palette'])
add('macOS accessibility', 'Design', ['macOS accessibility tree audit'])
add('Reinvent the SDLC', 'Lint & guardrails', ['Reinvent the SDLC for coding agents'])
add('Unslop', 'AGENTS.md', ['Unslop design rules'])
add('Human copy', 'Writing', ['Human copy rules'])
add('Find every attack', 'Review', ['Find every attack vector'])
add(
  'Year-end cleanup',
  [
    'Life admin',
    'Life admin',
    'Life admin',
    'Life admin',
    'Lint & guardrails',
    'Life admin',
    'AGENTS.md',
    'Simplification',
    'Review',
    'Review',
    'Life admin',
    'Life admin',
  ],
  [
    'Find what’s online about me',
    'Clean up my old posts',
    'Lock down my accounts',
    'Prove my backup works',
    'Get secrets off my computer',
    'Free up disk space',
    'Get my repo ready for agents',
    'Delete code nobody needs',
    'Audit my app like an attacker',
    'Review my agents’ access',
    'Cancel what I don’t use',
    'Turn 2026 into a 2027 plan',
  ],
)
// Section 1 is poteto's prompt with George's last phrase, so it keeps her credit and post date.
// Section 2 is the existing Deeper card, so it gets no card of its own.
const stack = (full) => [...full.matchAll(/^```\n([\s\S]*?)\n```$/gm)].map((m) => m[1])
add('Prompt stack', 'Workflow', ['Restate my goals'], {
  author: 'lauren (@poteto)',
  sources: [
    'https://x.com/poteto/status/2104744961904394699',
    'https://x.com/nurijanian/status/2135827030969287106',
  ],
  extract: ({ raw }) => [stack(raw)[0]],
})
add('Prompt stack', 'Workflow', ['Subproblems and a fresh critique'], {
  extract: ({ raw }) => [stack(raw)[2]],
})

add('Keep agent history', 'Workflow', ['Keep agent history for 6 months'])
add('Compute bottleneck', 'Performance', ['Compute bottleneck audit'])
add('Slow tool call', 'Performance', ['Slow tool call audit'])
add('Hidden 10x win', 'Performance', ['Hidden 10x win hunt'])
add('Turn history', 'Lint & guardrails', ['Turn history into evals'])
add('Slop audit', 'Simplification', ['Slop audit'])
add('Cost and wait', 'Performance', ['Cost and wait audit'])
add('Clean up useless', 'Workflow', ['Clean up useless PRs and issues'])
add('Purge useless', 'Testing', ['Purge useless unit tests'])
add('Make CI way', 'Performance', ['Make CI way faster'])

// Each card's final damage, with Pucki's first pass and Opus's blind rating kept beside it.
// Where they differ, Astra rated the card blind and the final level is the median of the three.
const ratings = new Map(
  JSON.parse(readFileSync('seed/damage/ratings.json', 'utf8')).map((r) => [r.id, r]),
)
for (const p of prompts) {
  const rating = ratings.get(slug(p.title))
  if (!rating) throw Error(`Rate ${p.title} in seed/damage/ratings.json`)
  ratings.delete(slug(p.title))
  const { damage: level, pucki, model, astra, reason } = rating
  p.damage = { level, pucki, model, astra, reason }
}
if (ratings.size) throw Error(`Unused damage ratings: ${[...ratings.keys()]}`)

rmSync('dist', { recursive: true, force: true })
cpSync('public', 'dist', { recursive: true })
writeFileSync(
  'dist/glossary.html',
  readFileSync('public/index.html', 'utf8').replace('/point-left.webp', '/handraise.webp'),
)
for (const [path, content] of localFiles) writeFileSync(`dist${path}`, content)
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
  'flame',
  'feather',
]) {
  icons[key] = readFileSync(`node_modules/lucide-static/icons/${key}.svg`, 'utf8')
}
writeFileSync('dist/library.json', JSON.stringify({ prompts, terms, categories, icons }))
writeAgentLibrary(prompts)
