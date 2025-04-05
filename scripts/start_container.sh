#!/bin/bash

echo "Starting up docker container"

# Build the docker image first

docker build --no-cache -t engine .

echo "Docker engine built successfully"



# Initialize Docker Swarm 

if ! docker info | grep -q "Swarm: active"; then
    docker swarm init
    echo "Docker swarm initialized"
else
    echo "Swarm already initialized"
fi


create_secret() {
    secret_name=$1
    secret_value=$2
    if ! docker secret ls | grep -q "$secret_name"; then
        echo "$secret_value" | docker secret create "$secret_name" -
        echo "Created secret: $secret_name"
    else
        echo "Secret $secret_name already exists"
    fi
}


create_secret "alpaca_api_key_broker" "CKQ9RYDWLHHVZU7LOC8N"
create_secret "alpaca_secret_key_broker" "IghUIpmrr3ycrhnAdspOosWT5SL8QhCqTHvldcHy"
create_secret "alpaca_api_key_trader" "PKK66126N7NPKBGOFUMC"
create_secret "alpaca_secret_key_trader" "xTJF6JrBIl9P6XNqnRt033F2XDxkcF15YexFhOZT"


create_secret "MYSQL_ROOT_PASSWORD" "rootpassword"
create_secret "MYSQL_DATABASE" "trading_db"
create_secret "MYSQL_USER" "trading_user"
create_secret "MYSQL_PASSWORD" "trading_password"
create_secret "REDIS_PASSWORD" "redis_secure_password123"



# Create overlay network

if ! docker network ls | grep -q "engine_alpaca_net"; then
    docker network create --driver overlay engine_alpaca_net
    echo "Created network overlay"
else
    echo "Network already exists"
fi

# Deploy Docker stack
docker stack deploy -c docker-compose.yml engine
echo "Docker stack deployed"


# Tail logs from the main service in the stack
docker service logs -f engine_engine
