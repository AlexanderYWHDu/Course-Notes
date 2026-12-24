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
    ese4170: ['Fall 2026','29 · Module 9','HW 5 due','Quiz 8']
  }
  const home = read('dist/index.html')
  for (const [slug,[term,...readings]] of Object.entries(courses)) {
    const item = index.find(c=>c.slug===slug)
    assert.equal(item?.term,term,slug)
    assert.ok(home.split('data-slug="'+slug+'"')[1].split('</article>')[0].includes(term),slug)
    const page = read('dist/courses/'+slug+'/index.html')
    assert.ok(page.includes(term) && page.includes('class="calendar-link"'),slug)
    assert.doesNotMatch(page,/Sample material|zoom\.us|[\w.+-]+@\w+\.edu/i)
    for (const text of readings) assert.ok(item.text.includes(text),text)
    for (const note of item.notes) assert.ok(read(join('dist',note.url,'index.html')).includes(term),note.url)
    assert.ok(!readdirSync('dist',{recursive:true}).some(f=>f.endsWith(slug+'.pdf')))
  }
  assert.ok(!existsSync('dist/private'))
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
