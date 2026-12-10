import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {readFileSync} from 'node:fs'
import {test} from 'node:test'
import {fileURLToPath} from 'node:url'

const entrypoint = fileURLToPath(new URL('../bin.js', import.meta.url))
const manifest = JSON.parse(
  readFileSync(new URL('../package.json', import.meta.url), 'utf8')
)

// The retirement plan sets these two strings. Do not change them.
const REMEDIATION =
  'npm rm -g @shopify/shop-cli && npm i -g @shopify/shop@latest && shop skill --install'
const STDOUT =
  '{"error":"package_replaced","replacement":"@shopify/shop","remediation":"npm rm -g @shopify/shop-cli && npm i -g @shopify/shop@latest && shop skill --install"}\n'

test('the old command returns migration instructions for every invocation', () => {
  for (const args of [[], ['--help'], ['--version'], ['search', 'hat']]) {
    const result = spawnSync(process.execPath, [entrypoint, ...args], {
      encoding: 'utf8',
    })
    assert.ifError(result.error)
    assert.equal(result.status, 1)
    assert.match(
      result.stderr,
      /@shopify\/shop-cli has been replaced by @shopify\/shop/
    )
    assert.ok(result.stderr.includes(`Run: ${REMEDIATION}\n`))
    assert.ok(
      result.stderr.includes(
        'pnpm rm -g @shopify/shop-cli && pnpm add -g @shopify/shop@latest && shop skill --install\n'
      )
    )
    assert.equal(result.stdout, STDOUT)
  }
})

test('the package is a shim with no dependencies and no Node.js version gate', () => {
  assert.equal(manifest.version, '0.3.0')
  assert.deepEqual(manifest.bin, {shop: 'bin.js'})
  assert.equal(manifest.engines, undefined)
  assert.equal(manifest.dependencies, undefined)
  assert.equal(manifest.devDependencies, undefined)
  assert.equal(manifest.scripts.install, undefined)
  assert.equal(manifest.scripts.postinstall, undefined)
})
