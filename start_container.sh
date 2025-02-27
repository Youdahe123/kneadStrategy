#!/bin/bash

echo "Starting up docker container"

# Build the docker image first

docker build -t engine .

echo "Docker engine built successfully"

docker build -t go-app -f Dockerfile.go . 

echo "Docker go application built successfully"

# Initialize Docker Swarm 

docker swarm init

echo "Docker swarm initialized"

# Create Docker secrets for Alpaca API keys

echo "CKQ9RYDWLHHVZU7LOC8N" | docker secret create alpaca_api_key_broker -
echo "IghUIpmrr3ycrhnAdspOosWT5SL8QhCqTHvldcHy" | docker secret create alpaca_secret_key_broker -
echo "PKK66126N7NPKBGOFUMC" | docker secret create alpaca_api_key_trader -
echo "xTJF6JrBIl9P6XNqnRt033F2XDxkcF15YexFhOZT" | docker secret create alpaca_secret_key_trader -
echo "Docker secrets uploaded"

echo "rootpassword" | docker secret create MYSQL_ROOT_PASSWORD -
echo "trading_db" | docker secret create MYSQL_DATABASE -
echo "trading_user" | docker secret create MYSQL_USER -
echo "trading_password" | docker secret create MYSQL_PASSWORD -
echo "Docker MariaDB secrets uploaded" 



# Create overlay network
docker network create --driver overlay engine_alpaca_net
echo "Created network overlay"

# Deploy Docker stack
docker stack deploy -c docker-compose.yml engine
echo "Docker stack deployed"

# Tail logs from the main service in the stack
docker service logs -f engine_engine
