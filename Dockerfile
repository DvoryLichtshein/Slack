FROM node:20-alpine

ENV NODE_TLS_REJECT_UNAUTHORIZED=0

WORKDIR /app

COPY package.json .

RUN npm install

COPY index.js .

CMD ["npm", "start"]
