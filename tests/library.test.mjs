import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const read = file => readFileSync(file, 'utf8')
const index = JSON.parse(read('dist/search.json'))
const html = readdirSync('dist', {recursive:true}).filter(f => f.endsWith('.html'))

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
