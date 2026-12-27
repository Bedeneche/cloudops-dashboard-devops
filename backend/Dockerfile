FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

# npm isn't needed at runtime and carries its own vulnerable packages
RUN rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx

COPY --chown=node:node . .

USER node

EXPOSE 5000

CMD ["node", "server.js"]
