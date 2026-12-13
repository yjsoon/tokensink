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
  for (const name of notes) {
    if (/^(Security audit|Break-it lead)/.test(name)) continue
    const entries = prompts.filter((p) => p.note === name)
    assert.ok(entries.length, name)
    for (const block of seed(name).matchAll(/^```\n([\s\S]*?)\n```$/gm)) {
      assert.ok(
        entries.some((p) => p.text === block[1]),
        name,
      )
    }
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
