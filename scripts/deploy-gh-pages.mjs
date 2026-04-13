import { cpSync, existsSync, mkdtempSync, readdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { execFileSync } from 'node:child_process'

function run(command, args, options = {}) {
  const output = execFileSync(command, args, {
    stdio: 'pipe',
    encoding: 'utf8',
    ...options,
  })

  return typeof output === 'string' ? output.trim() : ''
}

function runLogged(command, args, cwd) {
  execFileSync(command, args, {
    cwd,
    stdio: 'inherit',
  })
}

function commandSucceeds(command, args, options = {}) {
  try {
    execFileSync(command, args, {
      stdio: 'ignore',
      ...options,
    })
    return true
  } catch {
    return false
  }
}

const repoRoot = run('git', ['rev-parse', '--show-toplevel'])
const distDir = resolve(repoRoot, 'dist')

if (!existsSync(distDir)) {
  throw new Error('dist directory not found. Run npm run build before deployment.')
}

const tempWorktree = mkdtempSync(join(tmpdir(), 'chenjiongfu-gh-pages-'))
const sourceSha = run('git', ['rev-parse', '--short', 'HEAD'], { cwd: repoRoot })

const cleanup = () => {
  try {
    runLogged('git', ['worktree', 'remove', tempWorktree, '--force'], repoRoot)
  } catch {}
  try {
    rmSync(tempWorktree, { recursive: true, force: true })
  } catch {}
}

try {
  try {
    runLogged('git', ['fetch', 'origin', 'gh-pages:refs/heads/gh-pages'], repoRoot)
  } catch {}

  const hasLocalBranch = commandSucceeds('git', ['rev-parse', '--verify', 'gh-pages'], {
    cwd: repoRoot,
  })

  if (hasLocalBranch) {
    runLogged('git', ['worktree', 'add', tempWorktree, 'gh-pages'], repoRoot)
  } else {
    runLogged('git', ['worktree', 'add', '-b', 'gh-pages', tempWorktree], repoRoot)
  }

  for (const entry of readdirSync(tempWorktree, { withFileTypes: true })) {
    if (entry.name === '.git') {
      continue
    }

    rmSync(join(tempWorktree, entry.name), { recursive: true, force: true })
  }

  cpSync(distDir, tempWorktree, { recursive: true })

  runLogged('git', ['add', '-A'], tempWorktree)

  const status = run('git', ['status', '--short'], { cwd: tempWorktree })
  if (!status) {
    console.log('No gh-pages changes to publish.')
    cleanup()
    process.exit(0)
  }

  runLogged('git', ['commit', '-m', `chore: publish site for ${sourceSha}`], tempWorktree)
  runLogged('git', ['push', '-u', 'origin', 'gh-pages'], tempWorktree)

  console.log('Published dist to gh-pages successfully.')
} finally {
  cleanup()
}
