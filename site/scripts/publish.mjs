import { cpSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const dist = path.resolve(here, '../dist')
const root = path.resolve(here, '../..')

rmSync(path.join(root, 'assets'), { recursive: true, force: true })
cpSync(path.join(dist, 'assets'), path.join(root, 'assets'), { recursive: true })

for (const name of readdirSync(dist)) {
  const src = path.join(dist, name)
  if (name === 'assets') continue
  if (!statSync(src).isFile()) continue
  cpSync(src, path.join(root, name))
}

writeFileSync(path.join(root, '.nojekyll'), '')
console.log('published to', root)
