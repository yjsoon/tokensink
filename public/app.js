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
  document.title = 'Glossary · vocabmaxxer'
  $('h1').textContent = 'Glossary'
  $('.hero p').textContent = `${words.length} terms from the prompt library.`
  search.placeholder = 'Search terms and definitions…'
  $('aside').remove()
  $('.layout').classList.add('dictionary')
}

const day = 864e5
const long = (iso) => new Date(iso).toLocaleDateString('en-GB', { dateStyle: 'medium', timeZone: 'UTC' })
function age(p) {
  const days = Math.max(1, Math.floor((Date.now() - Date.parse(p.publishedAt)) / day))
  const text =
    days < 14
      ? `${days} d`
      : days < 61
        ? `${Math.round(days / 7)} wk`
        : days < 730
          ? `${Math.round(days / 30.44)} mo`
          : `${Math.round(days / 365.25)} yr`
  const era = `${p.era.join(' / ')} were current`
  return {
    text: (p.approximate ? '~' : '') + text,
    freshness: days < 91 ? 'fresh' : days < 274 ? 'ageing' : 'old',
    def: p.approximate
      ? `Saved ${long(p.publishedAt)}; the post date is unknown. ${era} then.`
      : `Posted ${long(p.publishedAt)}, when ${era}.`,
  }
}

function card(p) {
  const { text, freshness, def } = age(p)
  const sources = p.sources
    .map((s, i) =>
      s.startsWith('https://')
        ? `<a href="${escape(s)}" target="_blank" rel="noopener">Source${i ? ' ' + (i + 1) : ''}${icons['arrow-up-right']}</a>`
        : `<a href="${p.localSource}" target="_blank" rel="noopener">${p.localSource.endsWith('.png') ? 'Screenshot' : escape(s)}${icons['arrow-up-right']}</a>`,
    )
    .join('')
  return `<article>
    <button class="copy" aria-live="polite">${icons.copy}Copy</button>
    <div class="category">${icons[categories[p.category]]}${p.category}<span tabindex="0" class="age ${freshness}" data-def="${escape(def)}">${text}</span>${p.label ? `<span class="label">${escape(p.label)}</span>` : ''}</div>
    <h3>${escape(p.title)}</h3>
    <div class="text">${annotate(p.text)}</div>
    ${p.reference ? `<details><summary>View the 59 rules</summary><div class="text">${annotate(p.reference)}</div></details>` : ''}
    <footer><span>${escape(p.author)}${p.coder ? ' · Coder’s wording' : ''}</span>${sources}</footer>
  </article>`
}

let category = 'All prompts'
const view = { newest: false, hideOld: false }
const entries = prompts.map((p) => ({
  ...p,
  old: age(p).freshness === 'old',
  html: card(p),
  index: [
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
    .toLowerCase(),
}))
function render() {
  tip.hidden = true
  const query = search.value.trim().toLowerCase()
  const matches = entries.filter((p) => p.index.includes(query) && !(view.hideOld && p.old))
  // Approximate dates are only upper bounds, so they sort after every exact date.
  if (view.newest)
    matches.sort((a, b) => a.approximate - b.approximate || b.publishedAt.localeCompare(a.publishedAt))
  const group = (name) => matches.filter((p) => name === 'All prompts' || p.category === name)
  if (!glossary) {
    $('#filters').innerHTML = Object.entries(categories)
      .map(
        ([name, icon]) =>
          `<button aria-pressed="${category === name}" data-name="${name}">${icons[icon]}${name}<small>${group(name).length}</small></button>`,
      )
      .join('')
  }
  const definitions =
    glossary || (query && category === 'All prompts')
      ? words
          .filter((w) => `${w} ${terms[w]}`.toLowerCase().includes(query))
          .sort((a, b) => a.localeCompare(b))
      : []
  const visible = glossary ? [] : group(category)
  const list = definitions.length
    ? `<dl>${definitions.map((w) => `<div><dt>${w}</dt><dd>${escape(terms[w])}</dd></div>`).join('')}</dl>`
    : ''
  const cards = visible.map((p) => p.html).join('')
  results.innerHTML =
    (definitions.length > 3 ? cards + list : list + cards) ||
    '<p>No matches. Try another search or category.</p>'
  results.querySelectorAll('article').forEach((article, i) => {
    const p = visible[i]
    if (p.reference && query && p.reference.toLowerCase().includes(query))
      article.querySelector('details').open = true
    const button = article.querySelector('.copy')
    let timer
    button.onclick = async () => {
      clearTimeout(timer)
      try {
        await navigator.clipboard.writeText(p.text)
        button.innerHTML = icons.check + 'Copied'
      } catch {
        getSelection().selectAllChildren(article.querySelector('.text'))
        button.textContent = 'Copy manually'
      }
      timer = setTimeout(() => (button.innerHTML = icons.copy + 'Copy'), 1800)
    }
  })
}
if (!glossary)
  $('#filters').onclick = (e) => {
    const button = e.target.closest('button')
    if (!button) return
    category = button.dataset.name
    render()
    $('#filters [aria-pressed=true]').focus({ preventScroll: true })
    if (results.getBoundingClientRect().top < 0) results.scrollIntoView({ block: 'start' })
  }
if (!glossary) {
  $('#view').innerHTML =
    `<button aria-pressed="false" data-name="newest">${icons['arrow-down-wide-narrow']}Newest first</button>
    <button aria-pressed="false" data-name="hideOld">${icons['eye-off']}Hide old</button>`
  $('#view').onclick = (e) => {
    const button = e.target.closest('button')
    if (!button) return
    view[button.dataset.name] = !view[button.dataset.name]
    button.ariaPressed = view[button.dataset.name]
    render()
  }
}
search.oninput = render
document.onkeydown = (e) => {
  if (e.key === '/' && e.target !== search && !e.metaKey && !e.ctrlKey) {
    e.preventDefault()
    search.focus()
  }
  if (e.key === 'Escape') tip.hidden = true
}
function showTerm(e) {
  if (!e.target.matches('.term, .age')) return
  tip.textContent = e.target.dataset.def
  tip.hidden = false
  const r = e.target.getBoundingClientRect()
  tip.style.left =
    Math.max(10, Math.min(innerWidth - tip.offsetWidth - 10, r.left + (r.width - tip.offsetWidth) / 2)) + 'px'
  tip.style.top = (r.top > tip.offsetHeight + 12 ? r.top - tip.offsetHeight - 8 : r.bottom + 8) + 'px'
}
for (const event of ['mouseover', 'focusin', 'click']) document.addEventListener(event, showTerm)
for (const event of ['mouseout', 'focusout', 'scroll'])
  document.addEventListener(event, () => (tip.hidden = true))
render()
