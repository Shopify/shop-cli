import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {test} from 'node:test'
import {fileURLToPath} from 'node:url'

const entrypoint = fileURLToPath(new URL('../bin.js', import.meta.url))

test('the old command returns migration instructions for every invocation', () => {
  for (const args of [[], ['--help'], ['--version'], ['search', 'hat']]) {
    const result = spawnSync(process.execPath, [entrypoint, ...args], {
      encoding: 'utf8',
    })
    assert.ifError(result.error)
    assert.equal(result.status, 1)
    assert.match(result.stderr, /@shopify\/shop-cli has been replaced by @shopify\/shop/)
    assert.deepEqual(JSON.parse(result.stdout), {
      error: 'package_replaced',
      replacement: '@shopify/shop',
      remediation:
        'npm uninstall @shopify/shop-cli && npm install --save-exact @shopify/shop@1.3.0 && npm exec --no -- shop skill --install',
    })
    assert.equal(result.stdout.trimEnd().split('\n').length, 1)
  }
})
