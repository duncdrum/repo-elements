# @existdb/repo-elements

Lit 3 web components for displaying eXist-db package metadata (used by launcher and packagemanager).

## Install

```bash
npm install @existdb/repo-elements
```

## Usage

```html
<script type="module">
  import '@existdb/repo-elements/dist/repo-elements.js';
</script>

<table>
  <repo-name>my-app</repo-name>
  <repo-version>1.0.0</repo-version>
</table>
```

## Development

```bash
npm install
npm start          # Vite dev server + demo
npm run cy:run:ct  # Cypress component tests
npm run build:production
```

## `repo-app` and consumer apps

`repo-app` detects context (`launcher` or `packagemanager`) from an ancestor with `type="launcher"` / `type="packagemanager"`, or from its `context` attribute. It renders `launcher-app` or `packagemanager-app` when those custom elements are registered in the consuming bundle.

Alternatively, project a view with `<slot name="view">`.

## License

GPL-2.0-or-later
