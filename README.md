# JavaScript lint demo

A plain HTML and JavaScript counter with three intentional ESLint errors.

- Install dependencies: `npm install`
- Start the web app: `npm start`, then open http://localhost:8080
- Show lint errors: `npm run lint` (expected to fail)

The demo intentionally uses `var`, declares an unused variable, and uses `==`
instead of `===`. These trigger `no-var`, `no-unused-vars`, and `eqeqeq`.
The counter still works in the browser.

For inline diagnostics in VS Code, install the Microsoft ESLint extension
(`dbaeumer.vscode-eslint`). If working in the parent GitHub workspace, open
this project folder directly or configure ESLint working-directory auto detection.