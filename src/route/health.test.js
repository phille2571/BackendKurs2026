import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import app from '../app.js'

let server
let baseUrl

before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, resolve)
  })
  baseUrl = `http://localhost:${server.address().port}`
})

after(() => server.close())

test('GET /api/health says ok and the time', async () => {
  const res = await fetch(`${baseUrl}/api/health`)
  assert.equal(res.status, 200)
  const body = await res.json()
  assert.equal(body.status, 'ok')
  assert.ok(!Number.isNaN(Date.parse(body.time)))
})

test('uptime is a number of seconds', async () => {
  const res = await fetch(`${baseUrl}/api/health`)
  const body = await res.json()
  assert.equal(typeof body.uptime, 'number')
  assert.ok(body.uptime >= 0)
})

test('GET /api/health/memory gives the memory in MB', async () => {
  const res = await fetch(`${baseUrl}/api/health/memory`)
  assert.equal(res.status, 200)
  const body = await res.json()
  assert.equal(typeof body.heapUsedMb, 'number')
  assert.ok(body.rssMb >= 0)
})

test('an unknown part gives 404', async () => {
  const res = await fetch(`${baseUrl}/api/health/nope`)
  assert.equal(res.status, 404)
  assert.deepEqual(await res.json(), { error: 'Unknown part: nope' })
})

test('?details=true gives all the parts', async () => {
  const res = await fetch(`${baseUrl}/api/health?details=true`)
  const body = await res.json()
  assert.deepEqual(Object.keys(body), ['status', 'time', 'uptime', 'node', 'memory', 'system'])
})
