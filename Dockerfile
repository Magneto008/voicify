FROM node:20-slim

RUN apt-get update -y && apt-get install -y openssl

WORKDIR /app

COPY package*.json ./
COPY prisma ./prisma

# Install dependencies
RUN npm install

# Copy the rest of the project
COPY . .

# Build with env variables available
RUN NODE_OPTIONS="--max-old-space-size=512" npm run build

EXPOSE 3000

CMD ["npm","start"]