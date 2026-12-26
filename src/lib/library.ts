import { getCollection, type CollectionEntry } from 'astro:content'

function folder(entry: CollectionEntry<'guides'> | CollectionEntry<'notes'>) {
  return entry.id.split('/')[0]
}
function compare(a: {data: {order: number}, id:string}, b: typeof a) {
  return a.data.order - b.data.order || a.id.localeCompare(b.id)
}

// ★ marks exam priority in the source files. Pages and search show the plain title.
function clean(title: string) {
  return title.replace(/ \(★+\)$/, '')
}

export async function library() {
  const [guides, notes] = await Promise.all([getCollection('guides'), getCollection('notes')])
  const codes = new Set<string>()
  for (const note of notes) {
    if (!guides.some(g => folder(g) === folder(note))) throw Error('Missing guide for ' + note.id)
  }
  return guides.filter(g => !g.data.draft).sort(compare).map(guide => {
    const slug = folder(guide)
    const {code} = guide.data
    if (codes.has(code)) throw Error('Duplicate course code ' + code)
    codes.add(code)
    const url = '/courses/' + slug + '/'
    return {
      ...guide.data, guide, slug, url, dept: code.split(' ')[0],
      notes: notes.filter(n => !n.data.draft && folder(n) === slug).sort(compare).map(entry => ({
        entry, title: clean(entry.data.title), section: entry.data.section, url: url + entry.id.split('/').pop() + '/'
      }))
    }
  })
}
export type Course = Awaited<ReturnType<typeof library>>[number]
