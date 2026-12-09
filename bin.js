#!/usr/bin/env node

const remediation =
  'npm uninstall @shopify/shop-cli && npm install --save-exact @shopify/shop@1.3.0 && npm exec --no -- shop skill --install'

process.stderr.write(
  '@shopify/shop-cli has been replaced by @shopify/shop.\n' +
    'Use Node.js 22.21.0 or later in the 22 series, or Node.js 24.5.0 or later.\n' +
    'Run these commands from your npm project:\n' +
    remediation + '\n'
)
process.stdout.write(
  JSON.stringify({
    error: 'package_replaced',
    replacement: '@shopify/shop',
    remediation,
  }) + '\n'
)
process.exitCode = 1
