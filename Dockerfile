FROM ubuntu:22.04

ENV DEBIAN_FRONTEND=noninteractive

RUN apt-get clean && \
    rm -rf /var/lib/apt/lists/* && \
    apt-get update && apt-get install -y \
      g++ \
      cmake \
      libboost-all-dev \
      libssl-dev \
      curl \
      libcurl4-openssl-dev \
      git \
    && rm -rf /var/lib/apt/lists/*


RUN curl -fsSL https://deb.nodesource.com/setup_16.x | bash - && \
    apt-get install -y nodejs

    
WORKDIR /app


# RUN npm install -g typescript
# RUN npm install
# RUN npm install --save-dev @types/node 
# RUN npm install --save-dev @types/express


# RUN tsc

COPY package.json package-lock.json /app/

RUN npm install && \
    npm install -g typescript@4.9.5 && \
    npm install --save-dev @types/node @types/express @types/cors @types/ws @types/events @types/msgpack5 @types/readable-stream readable-stream


RUN npm dedupe && npm update

COPY . /app/

RUN if [ ! -f CMakeLists.txt ]; then echo "Error: CMakeLists.txt not found"; exit 1; fi

RUN mkdir build && cd build && \
    cmake -DCMAKE_CXX_STANDARD=17 .. && \
    make


COPY tsconfig.json /app/tsconfig.json


RUN tsc


CMD ["./build/testing"]
# CMD ["./build/testing", "&", "node", "testing.js"]

################################################################################

# workflow:

# docker build -t name_of_container .  (builds initial image for docker)

################################################################################

# docker-compose up  (starts multicontainer environment) 
#docker-comopose down  (ends the environment) 

#Key Options for docker-compose up
# -d: Run in detached mode (in the background).
# --build: Rebuild images before starting the containers.
# --remove-orphans: Remove containers for services not defined in the docker-compose.yml.

################################################################################

# docker run --rm engine 

# docker run --rm engine : runs a Docker container from the image named engine.

# docker run : This command starts a new container from a specified image.

# --rm  : This flag tells Docker to automatically remove the container once it stops running. 

# engine in our case is just the name of the container 

################################################################################


# We are using docker secrets, so make sure you deploy in Docker Swarm Mode:

# docker stack deploy -c docker-compose.yml engine
