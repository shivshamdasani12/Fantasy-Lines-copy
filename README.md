# FantasyLines Monorepo

## Getting Started

This project uses [npm workspaces](https://docs.npmjs.com/cli/v9/using-npm/workspaces) to manage dependencies across all packages (`client`, `server`, `shared`).

### 1. Clone the repository
```sh
git clone <repo-url>
cd fantasy-league
```

### 2. Install dependencies (from the root)
```sh
npm install
```
This will install all dependencies for all packages in the root `node_modules`.

### 3. Running the apps
- **Server:**
  ```sh
  cd server
  npm run dev
  ```
- **Client:**
  ```sh
  cd client
  npm run dev
  ```

## Workspaces configuration
Your root `package.json` should include:
```json
{
  "private": true,
  "workspaces": ["client", "server", "shared"]
}
```