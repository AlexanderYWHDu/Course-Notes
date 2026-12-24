import { library } from '../lib/library'

function searchable(body = '') {
  return body.replace(/\]\([^)]+\)/g, ']').replace(/<\/?(?:details|summary)>/g,'').replace(/\s+/g,' ')
}

export async function GET() {
  const courses = await library()
  return Response.json(courses.map(c => ({
    slug: c.slug, code: c.code, term: c.term, text: [c.code, c.term, c.title, c.summary, searchable(c.guide.body)].join(' '),
    notes: c.notes.map(n => ({title: n.title, url: n.url, text: searchable(n.entry.body)}))
  })))
}
