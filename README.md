# Express TypeScript REST API Boilerplate

A professional Node.js REST API boilerplate built with Express and TypeScript, featuring Prisma ORM, path aliasing, environment validation, and a clean project structure.

## 🚀 Features

- **TypeScript** - Type-safe development
- **Express** - Fast, unopinionated web framework
- **Prisma ORM** - Modern database toolkit with type safety
- **PostgreSQL** - Powerful relational database
- **Path Aliasing** - Clean imports using `@/` prefix
- **Environment Validation** - Runtime validation using Yup
- **Hot Reload** - Fast development with ts-node-dev
- **Production Ready** - Optimized build configuration

## 📁 Project Structure

```
.
├── src/
│   ├── config/
│   │   ├── env.ts          # Environment validation
│   │   └── database.ts     # Prisma client singleton
│   ├── routes/             # API routes
│   │   └── users.routes.ts # Example user routes
│   └── index.ts            # Application entry point
├── prisma/
│   ├── schema.prisma       # Database schema
│   ├── seed.ts             # Database seeding
│   └── migrations/         # Migration history
├── dist/                   # Compiled output (generated)
├── .env                    # Environment variables
├── .gitignore
├── package.json
├── tsconfig.json
├── prisma.config.ts        # Prisma configuration
├── README.md
└── PRISMA_SETUP.md         # Prisma setup guide
```

## 🛠️ Installation

### 1. Install dependencies:

```bash
npm install
```

### 2. Configure environment variables:

```bash
# .env file is already created with defaults
# Update the DATABASE_URL with your PostgreSQL credentials:
PORT=3000
NODE_ENV=development
DATABASE_URL="postgresql://postgres:password@localhost:5432/authentication?schema=public"
```

### 3. Set up Prisma and Database

```bash
# Generate Prisma Client
npm run prisma:generate

# Run database migrations
npm run prisma:migrate

# (Optional) Seed the database
npm run prisma:seed
```

For detailed Prisma setup instructions, see [PRISMA_SETUP.md](./PRISMA_SETUP.md)

## 📜 Available Scripts

### Development

```bash
npm run dev
```

Runs the application in development mode with hot reload.

### Build

```bash
npm run build
```

Compiles TypeScript to JavaScript in the `dist` folder.

### Preview/Production

```bash
npm run preview
```

Runs the compiled application from the `dist` folder.

### Prisma Scripts

```bash
# Generate Prisma Client
npm run prisma:generate

# Create and apply migrations (development)
npm run prisma:migrate

# Apply migrations (production)
npm run prisma:migrate:deploy

# Open Prisma Studio (database GUI)
npm run prisma:studio

# Seed the database
npm run prisma:seed

# Push schema changes without migrations
npm run db:push

# Pull schema from existing database
npm run db:pull
```

## 🔧 Path Aliasing

The project uses `@/` as an alias for the `src` directory:

```typescript
// Instead of:
import { env } from "../../../config/env";

// You can use:
import { env } from "@/config/env";
```

This works in both development and production builds.

## 🌍 Environment Variables

Environment variables are validated at startup using Yup. The following variables are required:

| Variable     | Type   | Default     | Description                               |
| ------------ | ------ | ----------- | ----------------------------------------- |
| PORT         | number | 3000        | Server port                               |
| NODE_ENV     | string | development | Environment (development/production/test) |
| DATABASE_URL | string | (required)  | PostgreSQL connection string              |

If validation fails, the application will throw a clear error and exit.

## 📝 API Endpoints

### Health Check

```http
GET /health
```

Returns server status and environment information.

### Root

```http
GET /
```

Returns welcome message and API version.

### Users API

```http
GET    /api/users      # Get all users
GET    /api/users/:id  # Get user by ID
POST   /api/users      # Create new user
DELETE /api/users/:id  # Delete user
```

Example request body for creating a user:

```json
{
  "email": "user@example.com",
  "name": "John Doe",
  "password": "securepassword"
}
```

## 🏗️ Adding New Routes

1. Create a route file in `src/routes/`:

```typescript
// src/routes/users.ts
import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
  res.json({ message: "Users route" });
});

export default router;
```

2. Import and use in `src/index.ts`:

```typescript
import userRoutes from "@/routes/users";

app.use("/api/users", userRoutes);
```

## 🐳 Docker Deployment

The application includes a production-ready Dockerfile with multi-stage builds and proper handling of TypeScript path aliases.

### Building the Docker Image

```bash
docker build -t express-typescript-app .
```

### Running with Docker

```bash
# Run the container with environment variables from .env file
docker run -p 3000:3000 --env-file .env express-typescript-app
```

### Using Docker Compose (Recommended)

```bash
# Start the application
docker-compose up -d

# View logs
docker-compose logs -f

# Stop the application
docker-compose down
```

### Docker Features

- ✅ **Multi-stage build** - Optimized image size by separating build and runtime stages
- ✅ **Path alias support** - Properly handles `@/` path alias using `module-alias`
- ✅ **Security** - Runs as non-root user
- ✅ **Health checks** - Built-in health monitoring
- ✅ **Environment variables** - Loads configuration from `.env` file
- ✅ **Prisma support** - Includes generated Prisma Client
- ✅ **Persistent storage** - Mounts `public/uploads` for file uploads

### Environment Variables in Docker

Create a `.env` file with your Supabase credentials and other configuration:

```env
PORT=3000
NODE_ENV=production
DATABASE_URL="postgresql://postgres.[PROJECT_REF]:[PASSWORD]@aws-1-ap-northeast-1.pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.[PROJECT_REF]:[PASSWORD]@aws-1-ap-northeast-1.pooler.supabase.com:5432/postgres"
JWT_SECRET="your-secret-key"
JWT_EXPIRES_IN="1h"
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
EMAIL_USER=your-email@example.com
EMAIL_PASS=your-app-password
```

**Important**: Never commit the `.env` file to version control. Use `.env.example` as a template.

### Running Database Migrations in Docker

```bash
# Run migrations before starting the app
docker-compose exec app npm run prisma:migrate:deploy
```

## 📦 Tech Stack

- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express
- **Database**: PostgreSQL (Supabase)
- **ORM**: Prisma
- **Validation**: Zod
- **Authentication**: JWT
- **File Upload**: Multer + Cloudinary
- **Email**: Nodemailer
- **Dev Tools**: ts-node-dev, tsconfig-paths
- **Containerization**: Docker

## 📄 License

ISC
