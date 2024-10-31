FROM ubuntu:20.04

ENV DEBIAN_FRONTEND=noninteractive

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

RUN if [ ! -f CMakeLists.txt ]; then echo "Error: CMakeLists.txt not found"; exit 1; fi

RUN mkdir build && cd build && \
    cmake -DCMAKE_CXX_STANDARD=17 .. && \
    make

CMD ["./build/testing"]




# workflow:

# docker build -t name_of_container .  (builds initial image for docker)

# docker-compose up  (starts multicontainer environment) 
#docker-comopose down  (ends the environment) 

#Key Options for docker-compose up
# -d: Run in detached mode (in the background).
# --build: Rebuild images before starting the containers.
# --remove-orphans: Remove containers for services not defined in the docker-compose.yml.


