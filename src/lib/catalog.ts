const search = document.querySelector<HTMLInputElement>('input[type=search]')!
const cards = [...document.querySelectorAll<HTMLElement>('.card')]
const savedOnly = document.querySelector<HTMLElement>('.catalog')!.dataset.saved === 'yes'
const filters = document.querySelectorAll<HTMLButtonElement>('[data-filter]')
const category = document.querySelector<HTMLSelectElement>('#category')!
const modes = document.querySelectorAll<HTMLButtonElement>('[data-view-mode]')
const normalize = (s:string) => s.toLowerCase().replace(/\s+/g, '')
type Entry = {slug:string, code:string, text:string, notes:{title:string, url:string, text:string}[]}
const index = new Map<string, Entry>()
let department = ''
let loading:Promise<void> | undefined

function update() {
  const query = search.value.toLowerCase()
  const semester = query.match(/\b(?:spring|summer|fall|winter)\s*\d{4}\b/)?.[0] ?? ''
  const terms = query.replace(semester, ' ').replace(/\bhw\s+(?=\d)/g, 'hw').split(/\s+/).filter(Boolean)
  if (terms.length && !loading) {
    loading = fetch('/search.json').then(r => r.json()).then((data:Entry[]) => {
      for (const item of data) index.set(item.slug, item)
      update()
    }).catch(() => {
      loading = undefined
      search.placeholder = 'Search course titles…'
      document.querySelector('#count')!.textContent = 'Full search unavailable. Showing course title matches.'
    })
  }
  let total = 0, available = 0
  for (const card of cards) {
    const item = index.get(card.dataset.slug!)
    const hits = card.querySelector<HTMLElement>('.hits')!
    hits.replaceChildren()
    const eligible = !savedOnly || !!card.querySelector('.save[aria-pressed=true]')
    if (eligible) available++
    const code = normalize(item?.code || card.querySelector('.code')!.textContent!)
    const codeSearch = /^(?:[a-z]+)?\d{3,}$/i.test(terms.join('')) && cards.some(c => normalize(c.querySelector('.code')!.textContent!).includes(terms.join('')))
    const base = codeSearch ? code : normalize(item?.text || (code + ' ' + card.querySelector('h2')!.textContent))
    const matches = (body:string) => terms.every(term => base.includes(term) || body.includes(term))
    if (terms.length && item && !codeSearch && !terms.every(t => code.includes(t))) {
      for (const note of item.notes) {
        const body = normalize(note.title + ' ' + note.text)
        if (!matches(body) || !terms.some(t => !code.includes(t) && body.includes(t))) continue
        const link = document.createElement('a')
        link.href = note.url
        link.textContent = note.title
        hits.append(link)
      }
    }
    hits.hidden = !hits.childElementCount
    const mismatch = (semester && normalize(card.querySelector('.term')!.textContent!) !== normalize(semester)) ||
      (department && card.dataset.dept !== department) ||
      (category.value && !card.dataset.category?.split('|').includes(category.value))
    card.hidden = !eligible || !!mismatch || (!matches('') && hits.hidden)
    if (!card.hidden) total++
  }
  filters.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === department)))
  document.querySelector('#count')!.textContent = total + (total===1?' course':' courses')
  document.querySelector<HTMLElement>('#empty')!.hidden = !!total || (savedOnly && !available)
  const unsaved = document.querySelector<HTMLElement>('#unsaved')
  if (unsaved) unsaved.hidden = !!available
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
  update()
  search.focus()
})
document.addEventListener('keydown', e => {
  if (e.key === '/' && !e.ctrlKey && !e.metaKey && e.target !== search) {
    e.preventDefault()
    search.focus()
  }
})
search.addEventListener('input', update)
document.addEventListener('savedchange', update)
setMode(document.documentElement.dataset.view)
update()
