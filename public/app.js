const $ = (selector) => document.querySelector(selector)
const glossary = location.pathname.startsWith('/glossary')
const search = $('input')
const results = $('#results')
const tip = $('#tip')
const { prompts, terms, categories, icons } = await fetch('/library.json')
  .then((r) => r.json())
  .catch((error) => {
    results.textContent = 'Couldn’t load the library. Reload to try again.'
    throw error
  })
const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
const words = Object.keys(terms).sort((a, b) => b.length - a.length)
const pattern = new RegExp(
  `(?<![\\w])(${words.map((w) => w.replaceAll('+', '\\+')).join('|')})s?(?![\\w])`,
  'gi',
)
function annotate(text) {
  return escape(text).replace(pattern, (match, base) => {
    const word = words.find((w) => w.toLowerCase() === base.toLowerCase())
    return `<span tabindex="0" class="term" data-def="${escape(terms[word])}">${match}</span>`
  })
}

$('#library').insertAdjacentHTML('afterbegin', icons.library)
$('#glossary').insertAdjacentHTML('afterbegin', icons['book-open'])
$(glossary ? '#glossary' : '#library').ariaCurrent = 'page'
$('label').insertAdjacentHTML('afterbegin', icons.search)
if (glossary) {
  document.title = 'Glossary · Token Sink'
  $('h1').textContent = 'Glossary'
  $('.hero p').textContent = `${words.length} terms from the prompt library.`
  search.ariaLabel = 'Search glossary'
  search.placeholder = 'Search terms and definitions…'
  $('aside').remove()
  $('.layout').classList.add('dictionary')
}

const day = 864e5
const long = (iso) => new Date(iso).toLocaleDateString('en-GB', { dateStyle: 'medium', timeZone: 'UTC' })
function age(p) {
  const days = Math.max(1, Math.floor((Date.now() - Date.parse(p.publishedAt)) / day))
  const [count, unit, word] =
    days < 14
      ? [days, 'd', 'day']
      : days < 61
        ? [Math.round(days / 7), 'wk', 'week']
        : days < 730
          ? [Math.round(days / 30.44), 'mo', 'month']
          : [Math.round(days / 365.25), 'yr', 'year']
  const freshness = days < 91 ? 'fresh' : days < 274 ? 'ageing' : 'old'
  const era = `${p.era.join(' / ')} were current`
  return {
    text: `${p.approximate ? '~' : ''}${count} ${unit}`,
    freshness,
    label: `Age: ${p.approximate ? 'about ' : ''}${count} ${word}${count === 1 ? '' : 's'}, ${freshness}`,
    def: p.approximate
      ? `Saved ${long(p.publishedAt)}; the post date is unknown. ${era} then.`
      : `Posted ${long(p.publishedAt)}, when ${era}.`,
  }
}

const levels = ['Light', 'Modest', 'Solid', 'Heavy', 'Wrecking']
function damage({ level, pucki, model, astra, reason }) {
  const word = levels[level - 1]
  const def = `${word}, ${level} of 5. ${reason}.${pucki === model ? '' : ` Pucki ${pucki} · Opus ${model} · Astra ${astra}`}`
  return `<span tabindex="0" class="damage d${level}" role="img" aria-label="Damage: ${word}, ${level} of 5" data-def="${escape(def)}"><span class="meter">${'<i></i>'.repeat(5)}</span>${word}</span>`
}

function card(p, id, { text, freshness, label, def }) {
  const sources = p.sources
    .map((s, i) =>
      s.startsWith('https://')
        ? `<a href="${escape(s)}" target="_blank" rel="noopener">Source${i ? ' ' + (i + 1) : ''}${icons['arrow-up-right']}</a>`
        : `<a href="${p.localSource}" target="_blank" rel="noopener">${p.localSource.endsWith('.png') ? 'Screenshot' : escape(s)}${icons['arrow-up-right']}</a>`,
    )
    .join('')
  return `<article>
    <button class="copy" id="copy-${id}" aria-labelledby="copy-${id} title-${id}" aria-live="polite">${icons.copy}Copy</button>
    <div class="category">${icons[categories[p.category]]}${p.category}${p.label ? `<span class="label">${escape(p.label)}</span>` : ''}</div>
    <h3 id="title-${id}">${escape(p.title)}</h3>
    <div class="text">${annotate(p.text)}</div>
    ${p.reference ? `<details><summary>View the 59 rules</summary><div class="text">${annotate(p.reference)}</div></details>` : ''}
    <footer><span>${escape(p.author)}${p.coder ? ' · Coder’s wording' : ''}</span>${sources}</footer>
    <div class="meta"><span tabindex="0" class="age ${freshness}" role="img" aria-label="${label}" data-def="${escape(def)}">${text}</span><span aria-hidden="true">·</span>${damage(p.damage)}</div>
  </article>`
}

let copyAttempt
function resetCopy() {
  if (!copyAttempt) return
  clearTimeout(copyAttempt.timer)
  copyAttempt.button.innerHTML = icons.copy + 'Copy'
  copyAttempt = null
}
async function copy(button, text) {
  resetCopy()
  const attempt = { button, focus: document.activeElement }
  copyAttempt = attempt
  try {
    await navigator.clipboard.writeText(text)
    if (attempt !== copyAttempt) return
    button.innerHTML = icons.check + 'Copied'
  } catch {
    if (attempt !== copyAttempt || document.activeElement !== attempt.focus) return
    const article = button.closest('article')
    if (article.querySelector('details')) {
      const field = document.createElement('textarea')
      field.ariaLabel = 'Prompt and rules to copy'
      field.readOnly = true
      field.value = text
      article.querySelector('h3').after(field)
      field.onblur = () => field.remove()
      field.focus()
      field.select()
      field.scrollTop = 0
    } else {
      getSelection().selectAllChildren(article.querySelector('.text'))
    }
    button.textContent = 'Copy manually'
  }
  attempt.timer = setTimeout(resetCopy, 1800)
}

const all = 'All prompts'
let category = all
const view = { sort: 'newest', hideOld: false, light: false }
results.textContent = ''
const entries = (glossary ? [] : prompts).map((p, id) => {
  const stamp = age(p)
  results.insertAdjacentHTML('beforeend', card(p, id, stamp))
  const article = results.lastElementChild
  const button = article.querySelector('.copy')
  button.onclick = () => copy(button, p.reference ? `${p.text}\n\n${p.reference}` : p.text)
  const index = [
    p.title,
    p.text,
    p.category,
    p.author,
    ...p.sources,
    p.note,
    p.tags,
    p.publishedAt,
    p.label,
    p.reference,
    p.coder ? 'Coder’s wording' : '',
  ]
    .join(' ')
    .toLowerCase()
  return {
    article,
    index,
    category: p.category,
    reference: p.reference?.toLowerCase(),
    publishedAt: p.publishedAt,
    approximate: p.approximate,
    old: stamp.freshness === 'old',
    damage: p.damage.level,
  }
})
const list = document.createElement('dl')
const definitions = words.toSorted((a, b) => a.localeCompare(b)).map((word) => {
  const row = document.createElement('div')
  row.innerHTML = `<dt>${escape(word)}</dt><dd>${escape(terms[word])}</dd>`
  list.append(row)
  return { row, index: `${word} ${terms[word]}`.toLowerCase() }
})
results.append(list)
const empty = document.createElement('p')
results.append(empty)
const filters = $('#filters')
if (filters) {
  filters.innerHTML = Object.entries(categories)
    .map(([name, icon]) => `<button data-name="${name}">${icons[icon]}${name}<small></small></button>`)
    .join('')
  filters.onclick = (e) => {
    const button = e.target.closest('button')
    if (!button) return
    category = button.dataset.name
    $('#selection').textContent = category === all ? '' : category
    render()
    button.focus({ preventScroll: true })
    if (results.getBoundingClientRect().top < 0) results.scrollIntoView({ block: 'start' })
  }
  $('#view').innerHTML =
    `<button aria-pressed="false" data-sort="newest">${icons['arrow-down-wide-narrow']}Newest first</button>
    <button aria-pressed="false" data-sort="damage">${icons.flame}Sort by damage</button>
    <button aria-pressed="false" data-name="hideOld">${icons['eye-off']}Hide old</button>
    <button aria-pressed="false" data-name="light">${icons.feather}Light only</button>`
  // Approximate cards sort by their saved date, after exact cards from the same day.
  const newest = (a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.approximate - b.approximate
  const sorts = { newest, damage: (a, b) => b.damage - a.damage || newest(a, b) }
  const sort = () => {
    for (const other of $('#view').querySelectorAll('[data-sort]'))
      other.ariaPressed = String(other.dataset.sort === view.sort)
    results.prepend(...entries.toSorted(sorts[view.sort]).map((entry) => entry.article))
  }
  sort()
  $('#view').onclick = (e) => {
    const button = e.target.closest('button')
    if (!button) return
    const { name, sort: choice } = button.dataset
    if (choice) {
      // Newest first is the default, so turning another sort off returns to it.
      view.sort = view.sort === choice ? 'newest' : choice
      sort()
    } else {
      view[name] = !view[name]
      button.ariaPressed = String(view[name])
    }
    render()
  }
}

function render() {
  hideTerm()
  resetCopy()
  const query = search.value.trim().toLowerCase()
  const counts = Object.fromEntries(Object.keys(categories).map((name) => [name, 0]))
  for (const entry of entries) {
    const match =
      entry.index.includes(query) && !(view.hideOld && entry.old) && !(view.light && entry.damage > 2)
    if (match) {
      counts[all]++
      counts[entry.category]++
    }
    entry.article.toggleAttribute('hidden', !match || (category !== all && entry.category !== category))
    if (entry.reference)
      entry.article.querySelector('details').open = !!query && entry.reference.includes(query)
  }
  for (const button of filters?.children ?? []) {
    const name = button.dataset.name
    button.ariaPressed = String(name === category)
    const count = button.querySelector('small')
    if (count.textContent !== String(counts[name])) count.textContent = counts[name]
  }
  let total = 0
  if (glossary || (query && category === all)) {
    for (const { row, index } of definitions) {
      const match = index.includes(query)
      row.style.display = match ? '' : 'none'
      if (match) total++
    }
  }
  list.hidden = !total
  if (total && total <= 3 && results.firstElementChild !== list) results.prepend(list)
  if (!glossary && total > 3 && results.firstElementChild === list) empty.before(list)
  empty.hidden = !!(total || counts[category])
  if (!empty.hidden) {
    empty.textContent = glossary
      ? 'No matching terms. Try another search.'
      : counts[all]
        ? 'No prompts in this category match. Try All prompts.'
        : 'No matches. Try another search.'
  }
}
search.oninput = render
document.onkeydown = (e) => {
  if (e.key === '/' && e.target !== search && !e.metaKey && !e.ctrlKey) {
    e.preventDefault()
    search.focus()
  }
  if (e.key === 'Escape') hideTerm()
}
let activeTerm
function hideTerm() {
  activeTerm?.removeAttribute('aria-describedby')
  activeTerm = null
  tip.hidden = true
}
function showTerm(e) {
  if (!e.target.matches('.term, .age, .damage')) return
  if (e.type === 'mouseover' && activeTerm === document.activeElement) return
  hideTerm()
  activeTerm = e.target
  activeTerm.setAttribute('aria-describedby', 'tip')
  tip.textContent = e.target.dataset.def
  positionTerm()
}
function positionTerm() {
  const r = activeTerm.getBoundingClientRect()
  tip.hidden = r.bottom <= 0 || r.top >= innerHeight
  if (tip.hidden) return
  tip.style.left =
    Math.max(10, Math.min(innerWidth - tip.offsetWidth - 10, r.left + (r.width - tip.offsetWidth) / 2)) + 'px'
  const top = r.top > tip.offsetHeight + 12 ? r.top - tip.offsetHeight - 8 : r.bottom + 8
  tip.style.top = Math.max(4, Math.min(top, innerHeight - tip.offsetHeight - 4)) + 'px'
}
for (const event of ['mouseover', 'focusin', 'click']) document.addEventListener(event, showTerm)
for (const event of ['mouseout', 'focusout'])
  document.addEventListener(event, (e) => {
    if (event === 'mouseout' && activeTerm === document.activeElement) return
    if (e.target === activeTerm) hideTerm()
  })
document.addEventListener('pointerdown', (e) => {
  if (e.target !== activeTerm) hideTerm()
})
function repositionTerm() {
  if (!activeTerm) return
  if (activeTerm === document.activeElement) positionTerm()
  else hideTerm()
}
document.addEventListener('scroll', repositionTerm)
window.addEventListener('resize', repositionTerm)
render()
