FROM node:18

WORKDIR /var/www/frontend

COPY package*.json ./
RUN npm install --legacy-peer-deps || true

EXPOSE 5173

CMD ["npm", "run", "dev"]
