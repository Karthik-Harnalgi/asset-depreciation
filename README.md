# Asset Depreciation Calculator API

This is a simple REST API built using **Node.js** and **Express.js**. It calculates the yearly depreciation of an asset using the **Straight-Line Depreciation** method.

## Features

- Calculate yearly depreciation
- Generate depreciation schedule for each year
- Input validation
- Proper error handling
- JSON response

---

## Technologies Used

- Node.js
- Express.js
- dotenv
- Morgan

---

## Installation

Clone the repository:

```bash
git clone <your-repository-url>
```

Move into the project folder:

```bash
cd asset-depreciation
```

Install the required packages:

```bash
npm install
```

Create a `.env` file in the project root and add:

```env
PORT=3000
```

Start the server:

```bash
npm start
```

or

```bash
node server.js
```

If everything is working correctly, you'll see:

```
Server running on port 3000
```

---

## API Endpoint

### POST `/calculate_asset_depreciation`

### Request Body

```json
{
  "cost": 100000,
  "salvageValue": 10000,
  "duration": 5
}
```

### Sample Response

```json
{
  "success": true,
  "message": "Depreciation calculated successfully",
  "data": {
    "cost": 100000,
    "salvageValue": 10000,
    "duration": 5,
    "yearlyDepreciation": 18000,
    "schedule": [
      {
        "year": 1,
        "depreciation": 18000,
        "bookValue": 82000
      }
    ]
  }
}
```

---

## Validation

The API checks for:

- Missing fields
- Invalid data types
- Cost greater than zero
- Salvage value cannot be negative
- Salvage value cannot be greater than cost
- Duration must be greater than zero

If any validation fails, the API returns a **400 Bad Request** response with an appropriate error message.

---

## Testing

You can test the API using **Postman** or **Thunder Client**.

Example URL:

```
POST http://localhost:3000/calculate_asset_depreciation
```

---

## Project Structure

```
asset-depreciation/
│
├── routes/
│   └── depreciation.js
│
├── utils/
│   └── depreciationCalculator.js
│
├── .env
├── .gitignore
├── README.md
├── package.json
└── server.js
```

---

## Author

**Karthik Y H**