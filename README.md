# Shop CLI has moved

Use [Shopify/shop](https://github.com/Shopify/shop) for the current Shop CLI and skill.

## Migrate your npm project

The replacement requires Node.js 22.21.0 or later in the 22 series, or Node.js 24.5.0 or later. Run these commands from your npm project.

```sh
npm uninstall @shopify/shop-cli
npm install --save-exact @shopify/shop@1.3.0
npm exec --no -- shop skill --install
```

If you need a new npm project, create a directory and run `npm init -y` there first.

Both packages provide a command named `shop`. The example removes the old
package from the project before it installs the replacement. If you also
installed the old CLI globally, remove it with the package manager that
installed it. Run `npm exec --no -- shop` from the project to use its
installed command.

Version 0.3.0 of `@shopify/shop-cli` prints migration instructions and exits with status 1.
