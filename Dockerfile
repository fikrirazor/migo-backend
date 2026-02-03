# ============================================
# Stage 1: Builder - Build the TypeScript application
# ============================================
FROM node:20-alpine AS builder

# Set working directory
WORKDIR /app

# Install build dependencies (required for native modules like bcrypt)
RUN apk add --no-cache python3 make g++

# Copy package files
COPY package.json package-lock.json ./

# Install all dependencies (including devDependencies for building)
RUN npm ci

# Copy source code and configuration files
COPY tsconfig.json ./
COPY prisma ./prisma
COPY src ./src

# Generate Prisma Client
RUN npm run prisma:generate

# Build TypeScript to JavaScript
# This compiles src/ to dist/ and handles the @/ path alias via tsconfig paths
RUN npm run build

# ============================================
# Stage 2: Production - Create minimal production image
# ============================================
FROM node:20-alpine AS production

# Set working directory
WORKDIR /app

# Install runtime dependencies for native modules
RUN apk add --no-cache python3 make g++

# Copy package files
COPY package.json package-lock.json ./

# Install only production dependencies
RUN npm ci --omit=dev

# Copy built application from builder stage
COPY --from=builder /app/dist ./dist

# Copy generated Prisma Client from builder stage
COPY --from=builder /app/src/generated ./src/generated

# Copy Prisma schema (needed for migrations at runtime if required)
COPY --from=builder /app/prisma ./prisma

# Copy public folder (for static files)
COPY public ./public

# Create a non-root user for security
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001

# Change ownership of the app directory
RUN chown -R nodejs:nodejs /app

# Switch to non-root user
USER nodejs

# Set environment to production
ENV NODE_ENV=production

# Expose the application port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000/health', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

# Start the application
# The module-alias package will resolve @/ to dist/ at runtime
CMD ["node", "-r", "module-alias/register", "dist/index.js"]
