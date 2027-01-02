import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const cwd = mkdtempSync(join(tmpdir(), 'startup-builder-consumer-'))
try {
  const [{ filename }] = JSON.parse(execFileSync('npm', [
    'pack', '--ignore-scripts', '--json', '--pack-destination', cwd,
  ], { encoding: 'utf8' }))

  writeFileSync(join(cwd, 'package.json'), '{"private":true}')
  execFileSync('npm', [
    'install', '--ignore-scripts', '--no-audit', '--no-fund', './' + filename,
  ], { cwd, stdio: 'inherit' })

  copyFileSync(new URL('./consumer.mjs', import.meta.url), join(cwd, 'consumer.mjs'))
  execFileSync(process.execPath, ['consumer.mjs'], { cwd, stdio: 'inherit' })
} finally {
  rmSync(cwd, { recursive: true, force: true })
}
