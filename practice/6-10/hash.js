import bcrypt from 'bcrypt'

// Hash the password given on the command line: node practice/6-10/hash.js anna-password
const password = process.argv[2]
if (!password) {
  console.error('Usage: node practice/6-10/hash.js <password>')
  process.exit(1)
}

const hash = await bcrypt.hash(password, 10)
console.log(hash)
