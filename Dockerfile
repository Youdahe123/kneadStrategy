FROM ubuntu:20.04

RUN apt-get update && apt-get install -y \
    g++ \
    cmake \
    libboost-all-dev \
    libssl-dev \
    curl \
    libcurl4-openssl-dev \
    git \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY . /app

RUN mkdir build && cd build && \
    cmake -DCMAKE_CXX_STANDARD=17 .. && \
    make

CMD ["./build/testing"]
