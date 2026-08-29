# Production Dockerfile for Enterprise Large-Scale CRM Platform
FROM node:20-alpine AS base

WORKDIR /app

# Copy root & workspace manifests
COPY package*.json ./
COPY apps/api/package*.json ./apps/api/
COPY apps/web/package*.json ./apps/web/
COPY packages/shared/package*.json ./packages/shared/
COPY packages/database/package*.json ./packages/database/

# Install workspace dependencies
RUN npm install

# Copy application source code
COPY . .

# Generate Prisma ORM client
RUN npx prisma generate --schema=packages/database/prisma/schema.prisma

# Build all workspace applications
RUN npm run build

EXPOSE 3000 5000

CMD ["npm", "run", "start"]
