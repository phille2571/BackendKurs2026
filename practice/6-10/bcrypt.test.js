import { test } from 'node:test'
import assert from 'node:assert/strict'
import bcrypt from 'bcrypt'

test('a hash is not the password, and starts with $2b$', async () => {
  const hash = await bcrypt.hash('anna-password', 10)
  assert.notEqual(hash, 'anna-password')
  assert.ok(hash.startsWith('$2b$10$'))
})

test('the same password gives a new hash each time: the salt', async () => {
  const first = await bcrypt.hash('anna-password', 10)
  const second = await bcrypt.hash('anna-password', 10)
  assert.notEqual(first, second)
})

test('compare() tells the right password from a wrong one', async () => {
  const hash = await bcrypt.hash('anna-password', 10)
  assert.equal(await bcrypt.compare('anna-password', hash), true)
  assert.equal(await bcrypt.compare('wrong-password', hash), false)
})
