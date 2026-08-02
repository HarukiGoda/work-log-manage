FROM oven/bun:alpine

RUN apk add --no-cache \
    curl \
    git \
    build-base \
    openssl-dev \
    pkgconfig \
    bash

RUN curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y \
    && export PATH="/root/.cargo/bin:${PATH}" \
    && rustup target add wasm32-unknown-unknown

ENV PATH="/root/.cargo/bin:${PATH}"

WORKDIR /app

CMD ["sleep", "infinity"]
