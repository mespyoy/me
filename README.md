# memin

A personal project for memin.

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
npm install
```

### Running the Project

```bash
npm start
```

### Development Mode

```bash
npm run dev
```

## Scripts

| Script | Description |
|--------|-------------|
| `start` | Run the project |
| `dev` | Run in development mode with nodemon |
| `test` | Run tests with Jest |
| `test:watch` | Run tests in watch mode |
| `lint` | Run ESLint |
| `lint:fix` | Run ESLint with fix |
| `build` | Build the project |
| `clean` | Clean build artifacts |

## Project Structure

```
.
├── index.js          # Entry point
├── package.json      # Project configuration
├── .gitignore        # Git ignore rules
├── .eslintrc.json    # ESLint configuration
├── jest.config.js    # Jest configuration
├── src/              # Source code
│   ├── index.js      # Main module
│   └── utils/        # Utility functions
│       └── logger.js # Logger utility
└── tests/            # Test files
    └── index.test.js # Tests for main module
```

## License

MIT