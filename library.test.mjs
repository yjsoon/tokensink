import { execFileSync } from 'node:child_process'
import {
  cpSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import assert from 'node:assert/strict'
import test from 'node:test'

const notes = readdirSync('seed/prompts').filter((name) => name.endsWith('.md'))
const seed = (name) => readFileSync(`seed/prompts/${name}`, 'utf8').replaceAll('\r\n', '\n')
const { prompts, terms } = JSON.parse(readFileSync('dist/library.json'))
const models = JSON.parse(readFileSync('models.json'))
// YJ supplied this source; the note is the SKILL.md itself.
const xqc = 'https://github.com/malonehedges/XQC-SWARM/blob/main/SKILL.md'

test('every seed note has at least one card', () => {
  assert.deepEqual(notes.filter((name) => !prompts.some((p) => p.note === name)), [])
})

test('post dates are exact unless the note has no dated source, and not after the note was saved', () => {
  const approximate = new Set(prompts.filter((p) => p.approximate).map((p) => p.note.split(/[ ,—]/)[0]))
  assert.deepEqual(
    [...approximate].sort(),
    ['Adversarial', 'Bombadil', 'Break-it', 'Deeper', 'Two-stage'],
  )
  for (const p of prompts) {
    const dates = seed(p.note).match(/^(?:saved|date): (\S+)/gm) ?? []
    const saved = dates.map((line) => line.split(' ')[1]).sort().at(-1)
    // Notes record dates in the saver's time zone, so allow one day against Singapore post dates.
    const lead = Date.parse(p.publishedAt) - Date.parse(saved)
    assert.ok(!saved || lead <= 864e5, `${p.title} ${p.publishedAt} > ${saved}`)
    assert.match(p.publishedAt, /^20\d\d-\d\d-\d\d$/, p.title)
    assert.ok(p.era.length >= 3, p.title)
  }
})

test('every card has a damage level, Pucki’s unchanged first pass and a short reason', () => {
  const pucki = JSON.parse(readFileSync('seed/damage/pucki-ratings.json'))
  assert.deepEqual(
    prompts.map((p) => [p.title, p.damage.pucki]),
    pucki.map((r) => [r.title, r.damage]),
  )
  for (const { title, damage } of prompts) {
    const { level, pucki, model, astra } = damage
    for (const n of [level, pucki, model]) assert.ok([1, 2, 3, 4, 5].includes(n), title)
    assert.ok(damage.reason.split(' ').length <= 12, title)
    // Agreed ratings stand; otherwise Astra breaks the tie and the median wins.
    const median = pucki === model ? pucki : [pucki, model, astra].sort()[1]
    assert.equal(astra === undefined, pucki === model, title)
    assert.equal(level, median, title)
  }
})

test('the model table is sourced and in release order', () => {
  for (const m of models) assert.match(m.source, /^https:\/\//, m.model)
  assert.deepEqual(models.map((m) => m.releasedAt), models.map((m) => m.releasedAt).sort())
})


function fixture(t) {
  const cwd = mkdtempSync(join(tmpdir(), 'vocab-'))
  t.after(() => rmSync(cwd, { recursive: true, force: true }))
  for (const dir of ['seed', 'public']) cpSync(dir, join(cwd, dir), { recursive: true })
  symlinkSync(resolve('node_modules'), join(cwd, 'node_modules'), 'junction')
  return {
    write: (note, text) => writeFileSync(join(cwd, 'seed/prompts', note), text),
    read: (file) => readFileSync(join(cwd, 'dist', file), 'utf8'),
    build() {
      execFileSync(process.execPath, [resolve('build.mjs')], { cwd, stdio: 'pipe' })
      return JSON.parse(this.read('library.json')).prompts
    },
  }
}

const sweep = 'Adversarial unit test sweep.md'
test('only note prose supplies attribution and ends extraction, even with CRLF', (t) => {
  const f = fixture(t)
  const text = 'Source: https://example.org/example\n## Note (Coder)\n\nKeep this line.'
  f.write(
    sweep,
    [
      '```sh',
      'echo hello',
      '```',
      '```',
      text,
      '```  ',
      '## Note (Coder)',
      'Source: https://example.org/private',
      '```',
      'ignored',
      '```',
    ]
      .join('\n')
      .replaceAll('\n', '\r\n'),
  )
  const p = f.build().find((p) => p.title === 'Adversarial unit test sweep')
  assert.equal(p.note, sweep)
  assert.equal(p.text, text)
  assert.deepEqual(p.sources, ['Seed note'])
  assert.equal(f.read(p.localSource), `${p.title}\nUnknown author · Seed note\n\n${text}\n`)
})

test('section prompts keep literal heading examples but stop at the next section', (t) => {
  const f = fixture(t)
  const note = notes.find((n) => n.startsWith('Lock golden'))
  const text = 'Include ## Prompt in the output.\n\n```md\n## Example\n```\n\n### Details\nFinish.'
  f.write(note, `# Intro\n## Prompt\n${text}\n\n## Credits\nDo not copy.`)
  assert.equal(f.build().find((p) => p.note === note).text, text)
})

test('each local excerpt belongs to its card, including after a URL', (t) => {
  const f = fixture(t)
  const note = notes.find((n) => n.startsWith('One-line'))
  f.write(note, seed(note).replace(/^source: .+$/m, 'sources: [https://example.org, transcript]'))
  const cards = f.build().filter((p) => p.note === note)
  assert.equal(cards.length, 3)
  for (const p of cards) {
    assert.deepEqual(p.sources, ['https://example.org', 'transcript'])
    assert.equal(f.read(p.localSource), `${p.title}\n${p.author} · transcript\n\n${p.text}\n`)
  }
})

test('malformed notes fail before replacing the last good library', (t) => {
  const f = fixture(t)
  f.build()
  const before = f.read('library.json')
  for (const bad of [
    '```\n  \n```',
    seed(sweep) + '\n```\nunfinished',
    '---\nsources: []\n---\n' + seed(sweep),
    seed(sweep).repeat(10000),
  ]) {
    f.write(sweep, bad)
    assert.throws(() => f.build(), /Adversarial unit test sweep\.md/)
    assert.equal(f.read('library.json'), before)
  }
  f.write(sweep, seed(sweep))
  f.write('Adversarial unit draft.md', '```\nWrong note.\n```')
  assert.throws(() => f.build(), /Adversarial/)
  assert.equal(f.read('library.json'), before)
})

test('every entry has verbatim seed text and provenance', () => {
  for (const p of prompts) {
    const raw = seed(p.note)
    assert.ok(p.text && raw.includes(p.text), p.title)
    assert.ok(p.author && p.sources.length, p.title)
    if (p.localSource?.endsWith('.png')) {
      assert.ok(raw.includes(`![[attachments${p.localSource}]]`), p.title)
      assert.deepEqual(
        readFileSync(`dist${p.localSource}`),
        readFileSync(`seed/prompts/attachments${p.localSource}`),
      )
    } else if (p.sources.some((s) => !s.startsWith('https://'))) {
      const excerpt = readFileSync(`dist${p.localSource}`, 'utf8')
      assert.ok(excerpt.startsWith(`${p.title}\n${p.author} · `), p.title)
      assert.ok(excerpt.endsWith(`\n\n${p.text}\n`), p.title)
    }
    for (const link of p.sources) assert.ok(raw.includes(link) || link === 'Seed note' || link === xqc, link)
  }
})

test('original and edited cards keep distinct credits and ordered sources', () => {
  assert.deepEqual(
    prompts
      .filter((p) => p.coder)
      .map((p) => p.title)
      .sort(),
    [
      '59 lint rules for coding agents',
      'Anti-slop rules, edited',
      'Bombadil browser fuzzing',
      'Combined design rules',
      'Five first-time users',
      'Write for a human reader',
    ],
  )
  const merged = prompts.find((p) => p.title === 'Combined design rules')
  assert.equal(merged.author, 'Vox (@voxyz_ai) and Andrew (@amlinarev)')
  assert.deepEqual(merged.sources, [
    'https://x.com/voxyz_ai/status/2128595139673145759',
    'https://x.com/amlinarev/status/2127527181991493835',
  ])
  assert.deepEqual(
    prompts.find((p) => p.title === 'Website design rules').sources,
    merged.sources.slice(0, 1),
  )
})

test('selected notes yield complete cards in order, without commands or commentary', () => {
  for (const name of new Set(prompts.map((p) => p.note))) {
    const raw = seed(name)
    const cards = prompts.filter((p) => p.note === name).map((p) => p.text)
    assert.ok(cards.length, name)
    const body = raw.split('\n## Note (Coder)')[0].trimEnd()
    if (name.startsWith('XQC')) {
      assert.deepEqual(cards, [raw.trimEnd()])
    } else if (name.startsWith('Goated')) {
      assert.deepEqual(
        cards,
        [...body.matchAll(/^> (.+)$/gm)].map((m) => m[1]),
      )
    } else if (name.startsWith('Performance hot-path')) {
      assert.deepEqual(
        cards,
        [...body.matchAll(/^\d+\. (.+)$/gm)].map((m) => m[1]),
      )
    } else if (name.startsWith('Game dev')) {
      assert.deepEqual(
        cards.slice(0, -1),
        [...body.matchAll(/^• (.+)$/gm)].slice(0, 7).map((m) => m[1]),
      )
    } else if (/^(Lock golden|Make CI)/.test(name)) {
      assert.deepEqual(cards, [body.split(/^## (?:Prompt|Summary)$/m)[1].trim()])
    } else {
      const expected = []
      let start
      const lines = raw.split('\n')
      for (const [i, line] of lines.entries()) {
        if (start === undefined && line.trimEnd() === '## Note (Coder)') break
        if (!line.startsWith('```')) continue
        if (start === undefined) start = i
        else {
          assert.equal(line.trimEnd(), '```', name)
          if (lines[start].trimEnd() === '```') expected.push(lines.slice(start + 1, i).join('\n'))
          start = undefined
        }
      }
      assert.equal(start, undefined, name)
      // Its section 2 is the existing Deeper card.
      if (name.startsWith('Prompt stack')) expected.splice(1, 1)
      assert.deepEqual(cards, expected, name)
    }
  }
})

test('the whole game vocabulary and engineering examples have definitions', () => {
  const game = seed(notes.find((name) => name.startsWith('Game dev')))
  const list = game.split('some words to yell at the swarm:')[1].split('## Note')[0].trim()
  assert.equal(prompts.find((p) => p.title === 'Game-feel vocabulary').text, list)
  const words = list
    .split('\n')
    .map((line) => line.replace(/^• (the )?/, '').replace(/ \(.*\)$/, ''))
  for (const [word, definition] of Object.entries(terms)) assert.ok(definition.trim(), word)
  for (const word of [...words, 'TLA+', 'ADR', 'drift lock', 'property test', 'n+1']) {
    assert.ok(Object.hasOwn(terms, word), word)
  }
})
