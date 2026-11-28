import { spawn } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const viteBin = path.join(root, 'node_modules', 'vite', 'bin', 'vite.js')

if (!fs.existsSync(viteBin)) {
  console.error('Vite não encontrado. Execute "npm install" antes de iniciar o painel.')
  process.exit(1)
}

const children = []
let shuttingDown = false

function shutdown(code = 0) {
  if (shuttingDown) return
  shuttingDown = true

  for (const child of children) {
    if (!child.killed) child.kill()
  }

  const timer = setTimeout(() => process.exit(code), 500)
  timer.unref()
}

function start(label, args) {
  const child = spawn(process.execPath, args, {
    cwd: root,
    stdio: 'inherit',
    env: process.env,
  })

  children.push(child)

  child.on('error', (error) => {
    console.error(`Não foi possível iniciar ${label}:`, error.message)
    shutdown(1)
  })

  child.on('exit', (code) => {
    if (shuttingDown) return
    console.error(`${label} foi encerrado inesperadamente.`)
    shutdown(code ?? 1)
  })

  return child
}

console.log('Iniciando o painel administrativo local...')
console.log('Painel: http://127.0.0.1:5174')
console.log('API:    http://127.0.0.1:3001')
console.log('Pressione Ctrl+C para encerrar.\n')

start('API administrativa', [path.join(root, 'server/admin.mjs')])
start('Interface administrativa', [viteBin, '--config', path.join(root, 'admin/vite.config.ts')])

process.on('SIGINT', () => shutdown(0))
process.on('SIGTERM', () => shutdown(0))
