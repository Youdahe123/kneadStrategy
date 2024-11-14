#!/bin/bash

echo "Starting up docker container"

# Build the docker image first

docker build -t engine .

echo "Docker engine built successfully"

# Initialize Docker Swarm 

docker swarm init

echo "Docker swarm initialized"

# Create Docker secrets for Alpaca API keys

echo "REPLACE-THIS-WITH-YOUR-BROKER-API-KEY" | docker secret create alpaca_api_key_broker -
echo "REPLACE-THIS-WITH-YOUR-BROKER-API-SECRET" | docker secret create alpaca_secret_key_broker -
echo "REPLACE-THIS-WITH-YOUR-TRADER-API-KEY" | docker secret create alpaca_api_key_trader -
echo "REPLACE-THIS-WITH-YOUR-TRADER-API-SECRET" | docker secret create alpaca_secret_key_trader -
echo "Docker secrets uploaded"

# Create overlay network
docker network create --driver overlay engine_alpaca_net
echo "Created network overlay"

# Deploy Docker stack
docker stack deploy -c docker-compose.yml engine
echo "Docker stack deployed"

#Live feed of the docker swarm logs
docker service logs -f engine_engine
