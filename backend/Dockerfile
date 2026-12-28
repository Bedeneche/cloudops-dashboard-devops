FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

# npm isn't needed at runtime and carries its own vulnerable packages
RUN rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx

COPY server.js db.js ./
COPY routes ./routes
COPY middleware ./middleware

USER node

EXPOSE 5000

CMD ["node", "server.js"]
