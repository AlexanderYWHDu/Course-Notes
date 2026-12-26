type Page = {title:string, url:string, text:string}
type Entry = Page & {slug:string, code:string, term:string, notes:Page[]}
type Hit = Page & {score:number}

const SHOWN = 4
const search = document.querySelector<HTMLInputElement>('input[type=search]')!
const catalog = document.querySelector<HTMLElement>('.catalog')!
const cards = [...catalog.querySelectorAll<HTMLElement>('.card')]
const savedOnly = catalog.dataset.saved === 'yes'
const filters = document.querySelectorAll<HTMLButtonElement>('[data-filter]')
const category = document.querySelector<HTMLSelectElement>('#category')!
const modes = document.querySelectorAll<HTMLButtonElement>('[data-view-mode]')
const status = document.querySelector<HTMLElement>('#count')!
const index = new Map<string, Entry>()
const expanded = new Set<string>()
let department = ''
let failed = false
let loading:Promise<void> | undefined

// Accents are dropped one character at a time, so match positions still fit the original text.
const fold = (s:string) => s.replace(/[À-ɏ]/g, c => c.normalize('NFD')[0]).toLowerCase()
const plural = (n:number, word:string) => n + ' ' + word + (n === 1 ? '' : 's')

// A term matches at the start of a word. "ese4170" and "hw5" also match "ESE 4170" and "HW 5".
function pattern(term:string) {
  const body = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/(?<=[a-z])(?=\d)/g, '\\s*').replace(/['’]/g, "['’]")
  return new RegExp('(?<![\\p{L}\\p{N}])' + body, 'gu')
}
function rank(page:Page, terms:RegExp[], phrase:RegExp, head:string):Hit | undefined {
  const title = fold(page.title), text = fold(page.text)
  let score = 0, own = false
  for (const term of terms) {
    const inTitle = title.match(term) ? 40 : 0
    const inText = Math.min(text.match(term)?.length ?? 0, 12)
    if (inTitle || inText) own = true
    else if (!head.match(term)) return
    score += inTitle + inText
  }
  if (!own) return
  if (title.match(phrase)) score += 60
  if (terms.length > 1 && text.match(phrase)) score += 20
  return {...page, score}
}
function highlight(parent:HTMLElement, text:string, terms:RegExp[]) {
  const spans = terms.flatMap(t => [...fold(text).matchAll(t)].map(m => [m.index, m.index + m[0].length])).sort((a, b) => a[0] - b[0])
  let at = 0
  for (const [from, to] of spans) {
    if (from < at) continue
    const mark = document.createElement('mark')
    mark.textContent = text.slice(from, to)
    parent.append(text.slice(at, from), mark)
    at = to
  }
  parent.append(text.slice(at))
}
function excerpt(text:string, terms:RegExp[], phrase:RegExp) {
  const body = fold(text)
  const found = [phrase, ...terms].map(t => body.search(new RegExp(t.source, 'u'))).find(i => i >= 0)
  if (found === undefined) return ''
  const from = found < 50 ? 0 : text.indexOf(' ', found - 50) + 1
  const end = from + 150 < text.length ? text.lastIndexOf(' ', from + 150) : text.length
  return (from ? '… ' : '') + text.slice(from, Math.max(end, found)) + (end < text.length ? ' …' : '')
}
function result(hit:Hit, terms:RegExp[], phrase:RegExp) {
  const link = document.createElement('a')
  const title = document.createElement('strong')
  link.href = hit.url
  highlight(title, hit.title, terms)
  link.append(title)
  const text = excerpt(hit.text, terms, phrase)
  if (text) {
    const line = document.createElement('span')
    highlight(line, text, terms)
    link.append(line)
  }
  return link
}
function load() {
  loading ??= fetch('/search.json').then(r => {
    if (!r.ok) throw Error(String(r.status))
    return r.json()
  }).then((data:Entry[]) => {
    failed = false
    for (const item of data) index.set(item.slug, item)
  }).catch(() => {
    failed = true
    loading = undefined
  }).then(update)
}

function update() {
  const query = fold(search.value).trim()
  const semester = query.match(/\b(spring|summer|fall|winter)\s*(\d{4})\b/)
  const words = query.replace(semester?.[0] ?? '', ' ').replace(/\bhw\s+(?=\d)/g, 'hw').split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w))
  const terms = words.map(pattern)
  const phrase = pattern(words.join(' '))
  if (terms.length && !index.size && !failed) load()

  const codes = cards.map(c => fold(c.querySelector('.code')!.textContent!))
  const byCode = /\d{3}/.test(query) && codes.some(code => terms.length && terms.every(t => code.match(t)))
  const ranked:{card:HTMLElement, score:number}[] = []
  let available = 0, notes = 0
  cards.forEach((card, i) => {
    const slug = card.dataset.slug!
    const item = index.get(slug)
    const box = card.querySelector<HTMLElement>('.hits')!
    const term = card.querySelector('.term')!.textContent!.toLowerCase()
    const head = codes[i] + ' ' + fold(card.querySelector('h2')!.textContent!)
    const eligible = !savedOnly || !!card.querySelector('.save[aria-pressed=true]')
    if (eligible) available++
    box.replaceChildren()
    const allowed = eligible &&
      (!semester || term === semester[1] + ' ' + semester[2]) &&
      (!department || card.dataset.dept === department) &&
      (!category.value || !!card.dataset.category?.split('|').includes(category.value))
    const inHead = terms.every(t => (byCode ? codes[i] : head).match(t))
    let hits:Hit[] = []
    if (allowed && terms.length && item && !byCode) {
      hits = [{title: 'Syllabus', url: item.url, text: item.text}, ...item.notes]
        .map(page => rank(page, terms, phrase, head)).filter(hit => !!hit).sort((a, b) => b.score - a.score)
      const limit = expanded.has(slug) ? hits.length : SHOWN
      box.append(...hits.slice(0, limit).map(hit => result(hit, terms, phrase)))
      if (hits.length > limit) {
        const more = document.createElement('button')
        more.textContent = 'Show all ' + hits.length + ' results'
        more.onclick = () => {
          expanded.add(slug)
          update()
          box.querySelectorAll('a')[SHOWN]?.focus()
        }
        box.append(more)
      }
    }
    box.hidden = !hits.length
    card.hidden = !allowed || (!inHead && !hits.length)
    if (!card.hidden) {
      notes += hits.length
      ranked.push({card, score: (inHead && terms.length ? 200 : 0) + (hits[0]?.score ?? 0)})
    }
  })
  const searching = terms.length > 0
  catalog.classList.toggle('results', searching && !byCode)
  const order = searching ? [...ranked].sort((a, b) => b.score - a.score).map(r => r.card) : cards
  if (order.some((card, i) => catalog.children[i] !== card)) catalog.prepend(...order)

  filters.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === department)))
  const total = plural(ranked.length, 'course')
  status.textContent = failed && searching ? 'Notes could not be searched. Showing course title matches. Type again to retry.'
    : searching && !index.size ? 'Searching…'
    : notes ? plural(notes, 'result') + ' in ' + total : total
  status.classList.toggle('sr', !searching)
  failed = false
  const vacant = category.value && !cards.some(c => c.dataset.category?.split('|').includes(category.value))
  document.querySelector('#empty h2')!.textContent = vacant ? 'No courses in ' + category.value + ' yet' : 'No matching courses'
  document.querySelector<HTMLElement>('#empty')!.hidden = !!ranked.length || (savedOnly && !available) || (searching && !index.size && !!loading)
  const unsaved = document.querySelector<HTMLElement>('#unsaved')
  if (unsaved) unsaved.hidden = !!available
}
// The query stays in the address, so Back returns to the same results.
function remember() {
  const url = new URL(location.href)
  if (search.value.trim()) url.searchParams.set('q', search.value.trim())
  else url.searchParams.delete('q')
  history.replaceState(history.state, '', url)
}
function setMode(mode='grid') {
  document.documentElement.dataset.view = mode
  modes.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.viewMode === mode)))
}
modes.forEach(b => b.onclick = () => {
  setMode(b.dataset.viewMode)
  try { localStorage.setItem('folio.view', b.dataset.viewMode!) } catch {}
})
filters.forEach(b => b.onclick = () => { department = b.dataset.filter!; update() })
category.onchange = update
document.querySelector('#empty button')!.addEventListener('click', () => {
  search.value = ''
  department = ''
  category.value = ''
  remember()
  update()
  search.focus()
})
document.addEventListener('keydown', e => {
  if (e.key === '/' && !e.ctrlKey && !e.metaKey && e.target !== search) {
    e.preventDefault()
    search.focus()
  }
})
search.addEventListener('input', () => {
  expanded.clear()
  remember()
  update()
})
document.addEventListener('savedchange', update)
search.value = new URLSearchParams(location.search).get('q') ?? search.value
setMode(document.documentElement.dataset.view)
update()
