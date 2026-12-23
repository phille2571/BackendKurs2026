import jwt from 'jsonwebtoken'
import { setTimeout as sleep } from 'node:timers/promises'

const secret = process.env.JWT_SECRET ?? 'a-secret-for-trying-only'

// Sign: the payload, the secret, and when it expires
const token = jwt.sign({ id: 1, username: 'anna' }, secret, { expiresIn: '2s' })
console.log('The token:')
console.log(token)

// The three parts: the header and the payload are only base64url, anyone can read them
const [header, payload] = token.split('.')
console.log('Header: ', Buffer.from(header, 'base64url').toString())
console.log('Payload:', Buffer.from(payload, 'base64url').toString())

// Verify: the signature must match the secret, and the token must not have expired
console.log('Verified:', jwt.verify(token, secret))

try {
  jwt.verify(token, 'another-secret')
} catch (error) {
  console.log('Another secret:', error.message)
}

await sleep(3000)
try {
  jwt.verify(token, secret)
} catch (error) {
  console.log('Three seconds later:', error.message)
}
