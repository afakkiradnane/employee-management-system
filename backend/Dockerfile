FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev --no-audit --no-fund

COPY --chown=node:node src ./src

ENV NODE_ENV=production
USER node

EXPOSE 5000

CMD ["npm", "start"]
