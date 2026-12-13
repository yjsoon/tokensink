import { readFileSync, readdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'

const notes = readdirSync('seed/prompts').filter((name) => name.endsWith('.md'))
const seed = (name) => readFileSync(`seed/prompts/${name}`, 'utf8')
const { prompts, terms } = JSON.parse(readFileSync('dist/library.json'))
const models = JSON.parse(readFileSync('models.json'))
// YJ supplied this source; the note is the SKILL.md itself.
const xqc = 'https://github.com/malonehedges/XQC-SWARM/blob/main/SKILL.md'

test('every entry has verbatim seed text and provenance', () => {
  for (const p of prompts) {
    const raw = seed(p.note).split('## Note (Coder)')[0]
    assert.ok(p.text && raw.includes(p.text), p.title)
    assert.ok(p.author && p.sources.length, p.title)
    if (!p.sources[0].startsWith('https://')) assert.ok(readFileSync(`dist${p.localSource}`).length)
    for (const link of p.sources) assert.ok(raw.includes(link) || link === 'Seed note' || link === xqc, link)
  }
})

test('every seed note has at least one card', () => {
  assert.deepEqual(notes.filter((name) => !prompts.some((p) => p.note === name)), [])
})

test('post dates are exact unless the note has no dated source, and not after the note was saved', () => {
  const approximate = new Set(prompts.filter((p) => p.approximate).map((p) => p.note.split(/[ ,—]/)[0]))
  assert.deepEqual(
    [...approximate].sort(),
    ['Adversarial', 'Bombadil', 'Break-it', 'Deeper', 'Exhaustive', 'Two-stage'],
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

test('the model table is sourced and in release order', () => {
  for (const m of models) assert.match(m.source, /^https:\/\//, m.model)
  assert.deepEqual(models.map((m) => m.releasedAt), models.map((m) => m.releasedAt).sort())
})

test('the Bombadil run prompt credits Coder for its wording', () => {
  assert.equal(prompts.find((p) => p.note.startsWith('Bombadil'))?.coder, true)
})

test('cards from fenced notes match complete prompt blocks, never commands or intervening prose', () => {
  for (const name of new Set(prompts.map((p) => p.note))) {
    const raw = seed(name).split('## Note (Coder)')[0]
    if (!raw.includes('```')) {
      assert.match(name, /^(Game dev|Goated|Lock golden|Make CI|Performance hot-path|XQC)/)
      continue
    }
    const expected = []
    let start
    const lines = raw.split('\n')
    for (const [i, line] of lines.entries()) {
      if (!line.startsWith('```')) continue
      if (start === undefined) start = i
      else {
        assert.equal(line, '```', name)
        if (lines[start] === '```') expected.push(lines.slice(start + 1, i).join('\n'))
        start = undefined
      }
    }
    assert.equal(start, undefined, name)
    assert.deepEqual(prompts.filter((p) => p.note === name).map((p) => p.text), expected, name)
  }
})

test('the whole game vocabulary and engineering examples have definitions', () => {
  const game = seed(notes.find((name) => name.startsWith('Game dev')))
  const words = [...game.split('some words')[1].matchAll(/^• (.+)$/gm)].map((m) => m[1])
  for (const word of [...words, 'TLA+', 'ADR', 'drift lock', 'property test', 'n+1']) {
    assert.ok(
      Object.keys(terms).some((t) => word.toLowerCase().includes(t.toLowerCase()) && terms[t]),
      word,
    )
  }
})
