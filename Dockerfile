FROM node:22.14-bullseye

WORKDIR /app

COPY package.json package-lock.json /app/


RUN npm install

COPY . /app/

RUN npm run build

EXPOSE 3001

CMD ["node", "dist/src/server.js"]
