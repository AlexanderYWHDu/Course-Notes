import { library } from '../lib/library'

// Plain text for matching and for the excerpts shown under each result.
function searchable(body = '') {
  return body
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/(?<!\\)\$([^$\n]+)\$/g, (_, math:string) => /[\\{}^_]/.test(math) ? '…' : math)
    .replace(/!?\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/^\s*(?:#{1,6}|>|[-+]|\d+\.)\s+/gm, '')
    .replace(/^[\s|:-]+$/gm, ' ')
    .replace(/\*+|`+|\\(?=\$)/g, '')
    .replace(/\s*\|\s*/g, ' · ')
    .replace(/\s+/g, ' ')
    .replace(/(?:· )+(?=·)/g, '')
    .trim()
}

export async function GET() {
  const courses = await library()
  return Response.json(courses.map(c => ({
    slug: c.slug, code: c.code, term: c.term, title: c.title, url: c.url,
    text: [c.summary, searchable(c.guide.body)].join(' '),
    notes: c.notes.map(n => ({title: n.title, url: n.url, text: searchable(n.entry.body)}))
  })))
}
