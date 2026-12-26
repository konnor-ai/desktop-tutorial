import test from 'node:test'
import assert from 'node:assert/strict'
import { readPrivateJournal } from '../src/private-journal.ts'

const source = 'https://app.notion.com/p/' + 'a1'.repeat(16)
const first = { title: '虚构样本甲', parts: [{ text: '测试文字' }, { text: '\n' },
  { text: '示例资料', href: 'https://example.org/notes?a=1#section' }, { text: '。' }] }
const last = { title: '虚构样本乙', parts: [{ text: '文本 <b>abc</b>' }] }
const record = { schema: 1, asOf: '2024-02-29', revision: 'b2'.repeat(32), source, entries: [first, last] }
const read = value => readPrivateJournal(value, '2024-03-01')
const withEntry = entry => ({ ...record, entries: [first, entry] })
const withPart = part => withEntry({ ...last, parts: [...last.parts, part] })

test('a dated record preserves exact inline text, links and order regardless of how much time has passed', () => {
  for (const today of [record.asOf, '2040-12-31']) assert.deepEqual(readPrivateJournal(record, today), record)
  assert.equal(readPrivateJournal(record, '2024-02-28'), null)
  assert.equal(readPrivateJournal(record, '2024-02-30'), null)
  for (const asOf of ['0000-01-01', '2023-02-29', '2024-1-02', '2024-02-30', '2024-03-01T00:00:00Z', 1])
    assert.equal(read({ ...record, asOf }), null)
})

test('bad metadata and noncanonical original links suppress only the journal', () => {
  for (const value of [undefined, null, [], {}, { ...record, schema: '1' }, { ...record, extra: true },
    { ...record, revision: record.revision.slice(1) }, { ...record, revision: record.revision.toUpperCase() },
    { ...record, revision: 'z'.repeat(64) }]) assert.equal(read(value), null)
  for (const link of [null, source.slice(1), source.slice(0, -1), source + '?x=y', source + '#a',
    source.replace('app.', 'user@app.'), source.replace('.com/', '.com.example.org/'), source.replace('/p/', '/x/')])
    assert.equal(read({ ...record, source: link }), null)
})

test('reject the entire record for duplicate titles, missing fields or malformed spans', () => {
  for (const entries of [null, [], [null], [first, first], [first, { ...first, title: first.title + ' ' }]])
    assert.equal(read({ ...record, entries }), null)
  for (const entry of [{ ...last, title: ' ' }, { ...last, title: 1 }, { ...last, extra: true },
    { ...last, parts: [] }, { ...last, parts: [{ text: '\n' }] }, { ...last, parts: null }])
    assert.equal(read(withEntry(entry)), null)
  for (const part of [null, {}, { text: '' }, { text: 1 }, { text: 'a\u0000' }, { text: 'a', html: 'b' },
    { text: ' ', href: 'https://example.org' }, { text: 'a', href: null }])
    assert.equal(read(withPart(part)), null)
})

test('only absolute HTTPS references without credentials or local and secret-bearing URLs are accepted', () => {
  for (const href of ['javascript:alert(1)', 'data:text/html,test', '/page', '//example.org', 'https:example.org',
    'https:///example.org', 'https://example.org\\path', 'http://example.org', 'https://user@example.org',
    'https://user:p@example.org', 'https://@example.org', 'https://example.org\n', 'https://localhost/',
    'https://127.0.0.1/', 'https://[::1]/', 'https://example.org/?%74oken=abc', 'https://example.org/#session=abc'])
    assert.equal(read(withPart({ text: 'test', href })), null, href)
})

test('bound entry, title, part and text sizes at their stated limits', () => {
  const parts = Array.from({ length: 100 }, () => ({ text: 'a' }))
  const entries = Array.from({ length: 32 }, (_, i) => ({ ...first, title: String(i) }))
  entries[0] = { title: '文'.repeat(140), parts }
  entries[1] = { ...entries[1], parts: [{ text: 'a'.repeat(4000) }] }
  assert.deepEqual(read({ ...record, entries }).entries, entries)
  assert.equal(read({ ...record, entries: [...entries, last] }), null)
  assert.equal(read(withEntry({ ...last, parts: [...parts, { text: 'b' }] })), null)
  assert.equal(read(withEntry({ ...last, title: '文'.repeat(141) })), null)
  assert.equal(read(withPart({ text: 'b'.repeat(4001) })), null)
})
