FROM node:26.13.1-slim

ENV TZ="Europe/London"

USER root

RUN apt-get update -qq \
    && apt-get install -qqy \
    curl \
    zip \
    openjdk-25-jre-headless && \
    curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip" && \
    unzip awscliv2.zip && wait && \
    ./aws/install

WORKDIR /app

COPY package*.json ./
COPY  --chmod=+x entrypoint.sh ./
COPY  ./.env.docker ./.env.docker
COPY --chmod=755 ./bin ./bin
COPY  --chmod=755 ./configs ./configs
COPY  --chmod=755 ./tests ./tests
COPY  --chmod=755 ./playwright.config.js ./playwright.config.js

RUN rm -rf allure-report allure-results playwright-report test-results && \
    npm install  &&\
    npx playwright install --with-deps && \
    chown -R node:node /app && chmod -R 755 /app

ENTRYPOINT [ "./entrypoint.sh" ]

# This is downloading the linux amd64 aws cli. For M1 macs build and run with the --platform=linux/amd64 argument. eg docker build . --platform=linux/amd64