# How to contribute

## Branching Strategy

We follow a **Git Flow** inspired workflow:

- **`main`**: Production-ready code. Never commit directly here.
- **`develop`**: The main integration branch for development.
- **`feature/feature-description`**: For adding new features.
- **`fix/name`**: For bug fixes.
- **`hotfix/name`**: For urgent production fixes (branches off `main`).


## Commit Convention

We use [Conventional Commits](https://www.conventionalcommits.org/) to keep the history readable:

| Type | Purpose | Example |
| :--- | :--- | :--- |
| **feat** | A new feature | `feat: add docker-compose support` |
| **fix** | A bug fix | `fix: resolve api timeout issue` |
| **docs** | Documentation only | `docs: update install instructions` |
| **refactor**| Code change that neither fixes a bug nor adds a feature | `refactor: clean up auth controller` |
| **chore** | Maintenance tasks (deps, config) | `chore: update node versions` |