FROM node:20-slim

# Install OpenSSL for Prisma
RUN apt-get update -y && apt-get install -y openssl

WORKDIR /app

COPY package*.json ./
COPY prisma ./prisma

RUN npm install

COPY . .

# Limit Node memory so builds don't crash on small EC2 instances
RUN NODE_OPTIONS="--max-old-space-size=512" npm run build

EXPOSE 3000

CMD ["npm","start"]