FROM node:22-alpine AS base
WORKDIR /app

ARG NEXT_PUBLIC_API_URL=http://localhost:4000/api
ARG NEXT_PUBLIC_APP_NAME=ResumeFlow

ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_APP_NAME=$NEXT_PUBLIC_APP_NAME

COPY package.json ./
COPY packages/shared/package.json ./packages/shared/
COPY frontend/package.json ./frontend/

RUN npm install --workspace=packages/shared --workspace=frontend

COPY packages/shared ./packages/shared
COPY frontend ./frontend

RUN npm --workspace=packages/shared run build
RUN npm --workspace=frontend run build

EXPOSE 3000

CMD ["npm", "--workspace=frontend", "run", "start"]
