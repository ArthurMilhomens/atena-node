# Personal Finance Tracker API

A RESTful API built with **NestJS** following **Domain-Driven Design (DDD)** principles for tracking personal finances. The system allows users to manage income, expenses, and monthly budgets with automatic currency conversion.

## 🏗️ Architecture

This project follows **Domain-Driven Design (DDD)** principles with clear separation of concerns:

- **`domain/`**: Entities, value objects, domain services, and repository interfaces
- **`application/`**: Use cases (business logic) and DTOs
- **`infrastructure/`**: TypeORM repositories, external API integrations (exchange rates), and database configuration
- **`interface/`**: HTTP controllers and routes (NestJS-specific)

The domain layer is completely framework-agnostic and contains no NestJS dependencies.

## 🚀 Features

- ✅ Register income and expense transactions
- ✅ Define monthly budgets per category
- ✅ View monthly financial summaries
- ✅ Automatic currency conversion to USD using external exchange rate API
- ✅ Budget tracking with exceeded budget warnings
- ✅ Full CRUD operations for transactions and budgets
- ✅ Swagger API documentation
- ✅ Input validation and error handling

## 📋 Prerequisites

- Node.js 20+ 
- Docker and Docker Compose (for easy setup)
- PostgreSQL 15+ (if running without Docker)

## 🛠️ Setup Instructions

### Option 1: Using Docker Compose (Recommended)

1. Clone the repository:
```bash
git clone <repository-url>
cd node-challenge
```

2. Copy the environment file:
```bash
cp env.example .env
```

3. Start the services:
```bash
docker-compose up -d
```

This will start:
- PostgreSQL database on port `5432`
- API server on port `3000`

4. Access the API:
- API: http://localhost:3000/api
- Swagger Documentation: http://localhost:3000/api/docs

### Option 2: Manual Setup

1. Install dependencies:
```bash
npm install
```

2. Set up PostgreSQL database:
```bash
createdb finance_tracker
```

3. Copy and configure environment variables:
```bash
cp env.example .env
# Edit .env with your database credentials
```

4. Run database migrations (TypeORM will auto-sync in development):
```bash
npm run start:dev
```

## 📝 Environment Variables

Create a `.env` file based on `env.example`:

```env
NODE_ENV=development
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_NAME=finance_tracker
```

## 🧪 Running the Application

```bash
# Development
npm run start:dev

# Production build
npm run build
npm run start:prod

# Run tests
npm run test

# Run e2e tests
npm run test:e2e

# Linting
npm run lint
```

## 📚 API Documentation

Once the application is running, access the Swagger documentation at:
- http://localhost:3000/api/docs

### API Endpoints

#### Transactions
- `GET /api/transactions` - Get all transactions
- `GET /api/transactions/:id` - Get a specific transaction
- `POST /api/transactions` - Create a new transaction
- `PUT /api/transactions/:id` - Update a transaction
- `DELETE /api/transactions/:id` - Delete a transaction

#### Budgets
- `GET /api/budgets` - Get all budgets (optional query: `?month=6&year=2024`)
- `GET /api/budgets/:id` - Get a specific budget
- `POST /api/budgets` - Create a new budget
- `PUT /api/budgets/:id` - Update a budget
- `DELETE /api/budgets/:id` - Delete a budget

#### Summary
- `GET /api/summary?month=6&year=2024` - Get monthly summary

## 📖 Example Requests

### Create a Transaction

```bash
curl -X POST http://localhost:3000/api/transactions \
  -H "Content-Type: application/json" \
  -d '{
    "type": "expense",
    "category": "food",
    "amount": 50.00,
    "currency": "EUR",
    "date": "2024-01-15",
    "description": "Lunch at restaurant"
  }'
```

### Create a Budget

```bash
curl -X POST http://localhost:3000/api/budgets \
  -H "Content-Type: application/json" \
  -d '{
    "category": "food",
    "amount": 1000.00,
    "currency": "USD",
    "month": 6,
    "year": 2024
  }'
```

### Get Monthly Summary

```bash
curl http://localhost:3000/api/summary?month=6&year=2024
```

## 🔄 Currency Conversion

The API automatically converts all transactions to USD using the [exchangerate.host](https://exchangerate.host/) API. When creating or updating a transaction:

- If currency is USD, `amountInUSD` equals `amount`
- If currency is not USD, the system fetches the current exchange rate and converts the amount
- The converted value is stored in `amountInUSD` for consistent reporting

## 🧩 Project Structure

```
src/
├── domain/                    # Domain layer (framework-agnostic)
│   ├── entities/              # Domain entities
│   ├── repositories/          # Repository interfaces
│   └── services/              # Domain services interfaces
├── application/               # Application layer
│   ├── dto/                   # Data Transfer Objects
│   └── use-cases/             # Business logic use cases
├── infrastructure/            # Infrastructure layer
│   ├── persistence/           # TypeORM implementation
│   └── external/              # External API integrations
└── interface/                 # Interface layer (NestJS)
    └── controllers/           # HTTP controllers
```

## ✅ Bonus Features Implemented

- ✅ Swagger/OpenAPI documentation
- ✅ `@nestjs/config` for environment variables
- ✅ Input validation with `class-validator`
- ✅ Comprehensive error handling
- ✅ Docker and Docker Compose setup
- ✅ CI-ready project structure (lint/test scripts)
- ✅ Clean code architecture following DDD

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## 📦 Technologies Used

- **NestJS** - Progressive Node.js framework
- **TypeORM** - ORM for TypeScript/JavaScript
- **PostgreSQL** - Relational database
- **Swagger** - API documentation
- **Docker** - Containerization
- **class-validator** - Validation decorators
- **axios** - HTTP client for external APIs

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.
