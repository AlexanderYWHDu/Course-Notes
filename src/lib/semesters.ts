import {library, type Course} from './library'

// Courses I took that have no page yet. An entry is skipped once a guide with the same code exists.
const unpublished = [
  {code: 'CSE 1301', title: 'Introduction to Computer Science', term: 'Fall 2025'},
  {code: 'CWP 1508', title: 'College Writing: Technology & Selfhood', term: 'Fall 2025'},
  {code: 'MATH 2130', title: 'Calculus III', term: 'Fall 2025'}
]
type Entry = Pick<Course, 'code' | 'title' | 'term'> & Partial<Pick<Course, 'url' | 'art' | 'notes'>>

const seasons = ['Spring', 'Summer', 'Fall', 'Winter']
function rank(term: string) {
  const [season, year] = term.split(' ')
  return Number(year) * 4 + seasons.indexOf(season)
}

export async function semesters() {
  const published = await library()
  const courses: Entry[] = [...published, ...unpublished.filter(u => !published.some(c => c.code === u.code))]
  return [...new Set(courses.map(c => c.term))].sort((a,b) => rank(b) - rank(a)).map(term => ({
    term, courses: courses.filter(c => c.term === term).sort((a,b) => a.code.localeCompare(b.code))
  }))
}
