import { readFileSync, readdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'

const notes = readdirSync('seed/prompts').filter((name) => name.endsWith('.md'))
const seed = (name) => readFileSync(`seed/prompts/${name}`, 'utf8')
const { prompts, terms } = JSON.parse(readFileSync('dist/library.json'))

test('every entry has verbatim seed text and provenance', () => {
  for (const p of prompts) {
    const raw = seed(p.note).split('## Note (Coder)')[0]
    assert.ok(p.text && raw.includes(p.text), p.title)
    assert.ok(p.author && p.sources.length, p.title)
    if (!p.sources[0].startsWith('https://')) assert.ok(readFileSync(`dist${p.localSource}`).length)
    for (const link of p.sources) assert.ok(raw.includes(link) || link === 'Seed note', link)
  }
})

test('the Bombadil run prompt credits Coder for its wording', () => {
  assert.equal(prompts.find((p) => p.note.startsWith('Bombadil'))?.coder, true)
})

test('cards from fenced notes match complete prompt blocks, never commands or intervening prose', () => {
  for (const name of new Set(prompts.map((p) => p.note))) {
    const raw = seed(name).split('## Note (Coder)')[0]
    if (!raw.includes('```')) {
      assert.match(name, /^(Game dev|Goated|Lock golden|Make CI|Performance hot-path)/)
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
