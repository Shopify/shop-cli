#!/usr/bin/env node

const remediation =
  'npm rm -g @shopify/shop-cli && npm i -g @shopify/shop@latest && shop skill --install'
const pnpmRemediation =
  'pnpm rm -g @shopify/shop-cli && pnpm add -g @shopify/shop@latest && shop skill --install'

process.stderr.write(
  '@shopify/shop-cli has been replaced by @shopify/shop.\n' +
    'Run: ' + remediation + '\n' +
    'If you installed @shopify/shop-cli with pnpm, run: ' + pnpmRemediation + '\n' +
    '@shopify/shop requires Node.js 22.21.0 or later in the 22 series, or Node.js 24.5.0 or later.\n'
)
process.stdout.write(
  JSON.stringify({
    error: 'package_replaced',
    replacement: '@shopify/shop',
    remediation,
  }) + '\n'
)
process.exitCode = 1
