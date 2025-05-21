# ---- Stage 1: Build ----
    FROM node:22.14-slim as builder

    WORKDIR /app
    
    # Install dependencies
    COPY package.json package-lock.json ./
    RUN npm install
    
    # Copy source code and build
    COPY . .
    RUN npm run build
    
    # ---- Stage 2: Production ----
    FROM node:22.14-slim
    
    WORKDIR /app
    
    # Only copy built output and required files
    COPY --from=builder /app/dist ./dist
    COPY --from=builder /app/package.json ./
    COPY --from=builder /app/package-lock.json ./
    
    # Install only production dependencies
    RUN npm install --omit=dev --ignore-scripts
    
    EXPOSE 3001
    
    CMD ["node", "dist/src/server.js"]




    # Made these changes because images being pushed to ECR were 400 -500 mb in size already and the free tier limit is 500 mb on AWS