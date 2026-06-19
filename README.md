# Gold Price Calculator 🥇

A premium web application that calculates gold prices using live spot price data scraped from the web.

## Formula

```
calculatedPrice = spotPrice × (95/100) × 0.0656 × weight
```

Where:
- **spotPrice**: Live gold spot price (USD per troy ounce), scraped via Playwright
- **95/100 (0.95)**: Purity factor (95% gold purity)
- **0.0656**: Conversion factor (troy ounce to grams)
- **weight**: User-selected weight in grams

## Tech Stack

| Layer    | Technology                |
|----------|--------------------------|
| Backend  | Node.js + Express        |
| Scraping | Playwright (Chromium)    |
| Frontend | Vue.js 3 + Vite          |
| Testing  | Vitest                   |
| Design   | Atomic Design + CSS      |

## Project Structure (Atomic Design)

```
gold-price/
├── server/                          # Backend API
│   ├── src/
│   │   ├── config/                  # Configuration constants
│   │   ├── controllers/             # Route handlers
│   │   ├── routes/                  # Express router definitions
│   │   ├── services/                # Business logic
│   │   │   ├── calculatorService.js # Price calculation (pure function)
│   │   │   └── scraperService.js    # Playwright web scraper
│   │   └── index.js                 # Express app entry point
│   └── tests/
│       ├── unit/                    # Unit tests
│       └── integration/             # Integration tests (network-dependent)
│
├── client/                          # Frontend SPA
│   ├── src/
│   │   ├── assets/                  # Global CSS
│   │   ├── components/
│   │   │   ├── atoms/               # Smallest UI elements
│   │   │   │   ├── AppButton.vue
│   │   │   │   ├── AppInput.vue
│   │   │   │   ├── LoadingSpinner.vue
│   │   │   │   └── PriceDisplay.vue
│   │   │   ├── molecules/           # Composed from atoms
│   │   │   │   ├── PriceCard.vue
│   │   │   │   └── WeightSelector.vue
│   │   │   └── organisms/           # Full sections
│   │   │       ├── GoldCalculator.vue
│   │   │       └── PriceHeader.vue
│   │   ├── composables/             # Vue 3 composables (hooks)
│   │   │   └── useGoldPrice.js
│   │   ├── views/                   # Page-level components
│   │   │   └── HomeView.vue
│   │   ├── App.vue
│   │   └── main.js
│   └── tests/
│       └── unit/                    # Frontend unit tests
│
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### Running

```bash
# Terminal 1: Start the backend server
cd server
npm run dev
# Server runs on http://localhost:3001

# Terminal 2: Start the frontend dev server
cd client
npm run dev
# App runs on http://localhost:5173
```

### Testing

```bash
# Run backend tests
cd server
npm test

# Run frontend tests
cd client
npm test
```

## API Endpoints

| Method | Endpoint             | Description                        |
|--------|---------------------|------------------------------------|
| GET    | `/api/gold/price`    | Get current gold spot price        |
| POST   | `/api/gold/calculate`| Calculate gold price for weight    |
| GET    | `/api/health`        | Health check                       |

### POST /api/gold/calculate

**Request Body:**
```json
{
  "weight": 5
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "spotPrice": 2650,
    "weight": 5,
    "purityFactor": 0.95,
    "conversionFactor": 0.0656,
    "calculatedPrice": 825.74,
    "formula": "spotPrice × (95/100) × 0.0656 × weight"
  }
}
```

## Design

- **Theme**: Premium dark mode with gold accents
- **Typography**: Inter + Outfit (Google Fonts)
- **Effects**: Glassmorphism, micro-animations, smooth transitions
- **Responsive**: Mobile-first design

## License

MIT
