# Asset Depreciation Calculator

A Node.js Express server that calculates asset depreciation using different methods.

## Features

- Straight-line depreciation method
- Declining balance depreciation method
- RESTful API endpoints

## Installation

```bash
npm install
```

## Usage

```bash
npm start
```

The server will run on `http://localhost:3000`

## API Endpoints

### POST /api/depreciation/calculate

Calculate depreciation for an asset.

**Request Body:**
```json
{
  "assetCost": 10000,
  "usefulLife": 5,
  "salvageValue": 1000,
  "method": "straight-line"
}
```

**Response:**
```json
{
  "method": "Straight-Line",
  "annualDepreciation": 1800,
  "schedule": [...]
}
```

## Environment Variables

- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment (development/production)

## Supported Depreciation Methods

- `straight-line` - Linear depreciation over useful life
- `declining-balance` - Double declining balance method
