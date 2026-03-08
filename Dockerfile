FROM node:20-slim

RUN apt-get update -y && apt-get install -y openssl

WORKDIR /app

COPY package*.json ./
COPY prisma ./prisma

RUN npm install

COPY . .

# Accept DATABASE_URL during build
ARG DATABASE_URL
ENV DATABASE_URL=$DATABASE_URL

RUN NODE_OPTIONS="--max-old-space-size=512" npm run build

EXPOSE 3000

CMD ["npm","start"]