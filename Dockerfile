# Use Node.js 18 Alpine for smaller image size
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Install system dependencies
RUN apk add --no-cache \
    curl \
    python3 \
    make \
    g++ \
    && rm -rf /var/cache/apk/*

# Copy package files
COPY package*.json ./

# Install all dependencies (including dev dependencies for build)
RUN npm ci && npm cache clean --force

# Copy source code
COPY . .

# Build TypeScript code
RUN npx tsc --project tsconfig.json

# Create uploads directory
RUN mkdir -p uploads

# Verify build output
RUN ls -la dist/

# Create non-root user for security
RUN addgroup -g 1001 -S nodejs
RUN adduser -S motelapp -u 1001

# Change ownership of the app directory
RUN chown -R motelapp:nodejs /app
USER motelapp

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD curl -f http://localhost:3000/health || exit 1

# Start the application
CMD ["npm", "start"]
