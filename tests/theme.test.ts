import { test } from 'node:test'
import assert from 'node:assert/strict'
import { normalizeTheme, resolveTheme } from '../src/lib/theme.ts'

test('first visits and invalid saved values default to light', () => {
  assert.equal(normalizeTheme(null), 'light')
  assert.equal(normalizeTheme('invalid'), 'light')
})
test('all supported theme preferences are preserved', () => {
  assert.equal(normalizeTheme('light'), 'light')
  assert.equal(normalizeTheme('dark'), 'dark')
  assert.equal(normalizeTheme('system'), 'system')
})
test('only the system preference follows the current color scheme', () => {
  assert.equal(resolveTheme('system', false), 'light')
  assert.equal(resolveTheme('system', true), 'dark')
  assert.equal(resolveTheme('light', true), 'light')
  assert.equal(resolveTheme('dark', false), 'dark')
})
