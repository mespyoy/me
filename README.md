# me

A modern TypeScript project with comprehensive development tools.

## Features

- TypeScript support
- ESLint for code linting
- Prettier for code formatting
- Jest for testing
- Lint-staged for pre-commit hooks

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
npm install
# or
yarn install
```

## Usage

### Build

```bash
npm run build
```

### Development

```bash
npm run dev
```

### Testing

```bash
npm run test
npm run test:watch
npm run test:coverage
```

### Linting

```bash
npm run lint
npm run lint:fix
```

### Formatting

```bash
npm run format
npm run format:check
```

## Project Structure

```
me/
├── src/             # Source code
│   └── index.ts     # Main entry point
├── tests/           # Test files
│   └── index.test.ts
├── scripts/         # Scripts
├── config/          # Configuration files
├── .gitignore
├── .eslintrc.json
├── .prettierrc
├── .lintstagedrc
├── tsconfig.json
├── jest.config.js
└── package.json
```

## License

MIT