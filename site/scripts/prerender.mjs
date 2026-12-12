import { readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const dist = path.resolve(here, '../dist')
const ssr = path.resolve(here, '../dist-ssr/entry-server.js')

const mod = await import(pathToFileURL(ssr).href)
const rendered = mod.render()
const htmlPath = path.join(dist, 'index.html')
const html = readFileSync(htmlPath, 'utf8')
const next = html.replace('<div id="root"></div>', `<div id="root">${rendered}</div>`)
if (next === html) throw new Error('Could not find <div id="root"> in dist/index.html')
writeFileSync(htmlPath, next)
console.log('prerendered', htmlPath, 'chars', rendered.length)
