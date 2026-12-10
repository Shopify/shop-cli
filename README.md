# Shop CLI has moved

`@shopify/shop-cli` is replaced by [`@shopify/shop`](https://www.npmjs.com/package/@shopify/shop). Use [Shopify/shop](https://github.com/Shopify/shop) for the current Shop CLI and skill.

## Migrate

```sh
npm rm -g @shopify/shop-cli && npm i -g @shopify/shop@latest && shop skill --install
```

The two packages provide a command named `shop`. Remove the old package first. If you do not, npm stops with an `EEXIST` error.

If you installed the old CLI with pnpm, remove it with pnpm:

```sh
pnpm rm -g @shopify/shop-cli && pnpm add -g @shopify/shop@latest && shop skill --install
```

`@shopify/shop` requires Node.js 22.21.0 or later in the 22 series, or Node.js 24.5.0 or later.

Version 0.3.0 of `@shopify/shop-cli` prints these instructions and exits with status 1.
