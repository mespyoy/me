# me

Personal project template.

## Getting Started

### Prerequisites

- Node.js >= 18.x
- npm >= 9.x

### Installation

```bash
npm install
```

### Running the Application

```bash
npm start
```

### Development Mode

```bash
npm run dev
```

## Scripts

| Script                 | Description                            |
| ---------------------- | -------------------------------------- |
| `npm start`            | Start the application                  |
| `npm run dev`          | Start in development mode with nodemon |
| `npm run build`        | Build the project                      |
| `npm test`             | Run tests                              |
| `npm run test:watch`   | Run tests in watch mode                |
| `npm run lint`         | Run ESLint                             |
| `npm run lint:fix`     | Run ESLint with fix                    |
| `npm run format`       | Format code with Prettier              |
| `npm run format:check` | Check code formatting                  |

## Project Structure

```
me/
├── src/
│   ├── index.js          # Entry point
│   └── utils/
│       └── index.js      # Utility functions
├── tests/
│   └── utils.test.js     # Tests for utils
├── .eslintrc.js          # ESLint configuration
├── .prettierrc           # Prettier configuration
├── .husky/               # Git hooks
├── .lintstagedrc         # Lint-staged configuration
├── .gitignore            # Git ignore rules
└── package.json          # Project configuration
```

## License

MIT
