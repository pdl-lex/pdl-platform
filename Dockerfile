FROM node:26-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm ci

COPY . .

ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL
ARG VITE_PAYLOAD_URL
ENV VITE_PAYLOAD_URL=$VITE_PAYLOAD_URL
ARG VITE_OIDC_AUTHORITY
ENV VITE_OIDC_AUTHORITY=$VITE_OIDC_AUTHORITY
ARG VITE_OIDC_CLIENT_ID
ENV VITE_OIDC_CLIENT_ID=$VITE_OIDC_CLIENT_ID

RUN npm run build

FROM node:26-alpine

RUN npm i -g serve@14.2.8

WORKDIR /app

COPY --from=build /app/dist ./dist

USER node

EXPOSE 3000

CMD [ "serve", "-s", "dist", "-p", "3000" ]
