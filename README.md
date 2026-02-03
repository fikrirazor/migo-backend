# Migo Backend

Mini grocery backend service - A lightweight backend application built with Express and TypeScript for educational purposes.

## Features

- RESTful API design
- Environment configuration management
- Error handling middleware
- Logging capabilities
- CORS and Helmet security headers
- Prisma ORM integration
- JWT authentication ready

## Tech Stack

- Node.js
- Express
- TypeScript
- Prisma
- PostgreSQL (or SQLite for development)
- Winston for logging

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env` and update values accordingly
4. Run in development mode: `npm run dev`
5. Or build for production: `npm run build` and then `npm start`

## Available Scripts

- `npm run dev`: Start the development server with hot reload
- `npm run build`: Compile TypeScript to JavaScript in `dist` folder
- `npm start`: Start the compiled application in production mode

## Endpoints

- `GET /api/v1` - Health check
- `GET /api/v1/health` - Detailed health check
- Other endpoints will be added based on modules

## Contributing

Feel free to contribute by submitting issues or pull requests.

## License

ISC