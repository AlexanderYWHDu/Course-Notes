import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const read = file => readFileSync(file, 'utf8')
const index = JSON.parse(read('dist/search.json'))
const html = readdirSync('dist', {recursive:true}).filter(f => f.endsWith('.html'))

test('semester labels and detailed calendars are published without private files', () => {
  const courses = {
    phil1040: ['Fall 2025','471c–474c','Question 3, Article 8','Justice as Fairness'],
    phil3100: ['Fall 2026','Troubles with Functionalism','1.2 and 3.1','The Extended Mind'],
    psych1000: ['Spring 2026','Statistical Reasoning in Everyday Life','55.1–55.3','Prosocial Relations'],
    ling1600: ['Fall 2026','Chapter 7, Pragmatics','HW 10 due Friday'],
    sds4010: ['Fall 2026','978-1886529236','Dirichlet distributions','Dec 14'],
    ese4170: ['Fall 2026','29 · Module 9','HW 5 due','Quiz 8'],
    cse2407: ['Spring 2026','Master Theorem','Exam 2, Wednesday, March 25','KC 8.3'],
    math3300: ['Spring 2026','4.5, 4.6, 4.8, 5.9','Midterm 2, Apr 10','7.4 and final review'],
    math3010: ['Fall 2026','Martin Liebeck','Friday, December 11'],
    sds3020: ['Spring 2026','978-0321852991','Independent and paired samples tests'],
    econ1501: ['Fall 2025','9781265399672','The Economics of Information','Monday, November 3'],
    econ1502: ['Fall 2025','9781319434281','Chapters 18, 19, 20','Fiscal policy'],
    soc2060: ['Spring 2026','Halfway Home','Lessons from Gideon','Final paper due']
  }
  const home = read('dist/index.html')
  for (const [slug,[term,...readings]] of Object.entries(courses)) {
    const item = index.find(c=>c.slug===slug)
    assert.equal(item?.term,term,slug)
    assert.ok(home.split('data-slug="'+slug+'"')[1].split('</article>')[0].includes(term),slug)
    const page = read('dist/courses/'+slug+'/index.html')
    assert.ok(page.includes(term) && page.includes('class="calendar-link"'),slug)
    assert.equal((page.match(/<strong>Professor: [^<]+<\/strong>/g) ?? []).length, ['psych1000','sds3020'].includes(slug) ? 2 : 1, slug)
    assert.doesNotMatch(page,/Sample material|zoom\.us|[\w.+-]+@\w+\.edu/i)
    for (const text of readings) assert.ok(item.text.includes(text),text)
    for (const note of item.notes) assert.ok(read(join('dist',note.url,'index.html')).includes(term),note.url)
    assert.ok(!readdirSync('dist',{recursive:true}).some(f=>f.endsWith(slug+'.pdf')))
  }
  assert.ok(!existsSync('dist/private'))
})

test('ESE 4170 links the 16 notes in module order and includes all review problems and answers', () => {
  const { notes } = index.find(course => course.slug === 'ese4170')
  const guide = read('dist/courses/ese4170/module-guide/index.html')
  const rows = guide.split('id="contents"')[1].split('<tbody>')[1].split('</tbody>')[0]
  const links = [...rows.matchAll(/href="([^"]+)"/g)].map(m => m[1])
  assert.equal(links.length, 17)
  assert.deepEqual(links, notes.slice(1).map(n => n.url))
  assert.deepEqual([...new Set([...rows.matchAll(/<td>Module (\d) ·/g)].map(m => m[1]))], [...'123456789'])
  const review = read('dist/courses/ese4170/quick-reference/index.html')
  for (const id of ['short-diagnostic-problems', 'answers']) {
    const list = review.split('id="'+id+'"')[1].split('</ol>')[0]
    assert.equal(list.match(/<li>/g)?.length,14,id)
  }
})

test('SDS 4010 maps all 40 lectures to the numbered chapters', () => {
  const { notes } = index.find(course => course.slug === 'sds4010')
  const map = read('dist/courses/sds4010/lecture-map/index.html')
  const chapters = notes.filter(note => /^\d\d · /.test(note.title))
  assert.equal(chapters.length, 18)
  const list = map.split('id="chapters"')[1].split('id="lecture-map"')[0]
  const rows = map.split('id="lecture-map"')[1].split('<tbody>')[1].split('</tbody>')[0]
  assert.deepEqual([...list.matchAll(/href="([^"]+)"/g)].map(m => m[1]), chapters.map(n => n.url))
  const lectures = [...rows.matchAll(/<tr>([\s\S]*?)<\/tr>/g)]
  assert.equal(lectures.length, 40)
  for (const [i, [, row]] of lectures.entries()) {
    assert.match(row, new RegExp('<td[^>]*>' + (i+1) + '</td>'))
    const links = [...row.matchAll(/href="([^"]+)">(\d+)<\/a>/g)]
    assert.ok(links.length, 'Lecture ' + (i+1))
    for (const [, url, number] of links) assert.equal(url, chapters[Number(number)-1].url)
  }
})

test('PHIL 1040 links each reflection from the assigned reading in class order', () => {
  const { notes } = index.find(course => course.slug === 'phil1040')
  const guide = read('dist/courses/phil1040/index.html')
  const links = [...guide.matchAll(/href="([^"]+)">Reflection<\/a>/g)]
  assert.equal(notes.length, 25)
  assert.deepEqual(links.map(m => m[1]), notes.map(note => note.url))
  for (const note of notes) {
    const page = read(join('dist', note.url, 'index.html'))
    for (const id of ['outline', 'question-1', 'question-2']) assert.ok(page.includes('id="'+id+'"'), note.url)
    assert.doesNotMatch(page, /\.docx|Sample material|Project Gutenberg/i)
  }
})

test('semesters lists every course once under its term and links only published ones', () => {
  const page = read('dist/semesters/index.html')
  const sections = Object.fromEntries(page.split('<section').slice(1).map(s => [s.match(/<h2[^>]*>([^<]+)/)[1], s]))
  assert.deepEqual(Object.keys(sections), ['Fall 2026','Spring 2026','Fall 2025'])
  for (const course of index) {
    assert.ok(sections[course.term].includes('href="'+course.url+'"'), course.code)
    assert.equal(page.split('>'+course.code+'<').length, 2, course.code)
  }
  for (const code of ['CSE 1301','CWP 1508','MATH 2130']) assert.ok(sections['Fall 2025'].includes('>'+code+'<'), code)
  assert.equal(page.match(/href="\/courses\//g).length, index.length)
})

test('every indexed course and note has a page', () => {
  assert.ok(index.length)
  for (const course of index) {
    const page = read('dist/courses/' + course.slug + '/index.html')
    for (const note of course.notes) {
      assert.ok(page.includes(note.url), note.url)
      assert.ok(existsSync(join('dist', note.url, 'index.html')), note.url)
    }
  }
})

test('local links work and math renders', () => {
  for (const filename of html) {
    const page = read(join('dist',filename))
    if (filename.startsWith('courses')) {
      assert.doesNotMatch(page,/\[\[|\[!(check|warning|hint|answer)\]/,filename)
      for (const [,id] of page.matchAll(/href="#([^"]+)"/g)) {
        assert.ok(page.includes('id="' + decodeURIComponent(id) + '"'), filename + ' missing anchor ' + id)
      }
    }
    assert.doesNotMatch(page,/katex-error|class="math-(inline|display)"/,filename)
    for (const [,href] of page.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
      if (href.startsWith('//')) continue
      const file = join('dist',decodeURIComponent(href),href.endsWith('/') ? 'index.html' : '')
      assert.ok(existsSync(file), filename + ' links to ' + href)
    }
  }
})

test('draft notes are excluded from output and search', () => {
  for (const path of readdirSync('src/content',{recursive:true})) {
    if (!path.endsWith('.md')) continue
    const content = read(join('src/content',path))
    if (!/^draft: true\s*$/m.test(content.split('---')[1])) continue
    const [slug, type, name] = path.split(/[\\/]/)
    const url = '/courses/' + slug + '/' + (type==='notes'?name.slice(0,-3)+'/':'')
    assert.ok(!existsSync(join('dist',url,'index.html')),url)
    assert.ok(!index.some(c => type==='notes' ? c.notes.some(n=>n.url===url) : c.slug===slug),url)
  }
})
