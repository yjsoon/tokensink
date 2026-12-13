import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const read = (path) => readFileSync(`dist${path}`, 'utf8')

test('without JavaScript both indexes lead to the complete library text', () => {
  assert.match(read('/index.html'), /href="\/llms.txt"/)
  const guide = read('/llms.txt')
  assert.ok(guide.includes('/prompts.json'))
  const index = JSON.parse(read('/prompts.json'))
  const { prompts } = JSON.parse(read('/library.json'))
  assert.equal(index.length, prompts.length)
  assert.equal(new Set(index.map((p) => p.url)).size, prompts.length)
  for (const p of prompts) {
    const { url } = index.find((item) => item.title === p.title)
    assert.ok(guide.includes(`[${p.title}](${url})`), p.title)
    assert.ok(read(url).includes(p.text), p.title)
  }
})

test('the sweep targets edge cases and the lint prompt includes all its rules', () => {
  assert.match(read('/prompts/adversarial-unit-test-sweep.txt'), /malformed inputs, race conditions/)
  const lint = read('/prompts/59-lint-rules-for-coding-agents.txt')
  assert.equal(lint.match(/^\d+\//gm)?.length, 59)
})
